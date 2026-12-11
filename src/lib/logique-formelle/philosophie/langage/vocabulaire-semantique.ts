import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

/** Cinq sièges décrits par des traits (sèmes), d'après l'analyse classique de Bernard Pottier : S pour s'asseoir, P sur pied, U pour une seule personne, D avec dossier, B avec bras. */
const SIEGES = {
  domaine: ["chaise", "fauteuil", "tabouret", "canapé", "pouf"],
  constantes: { a: "chaise", b: "fauteuil", c: "tabouret", d: "canapé", e: "pouf" },
  predicats: {
    S: ["chaise", "fauteuil", "tabouret", "canapé", "pouf"],
    P: ["chaise", "fauteuil", "tabouret", "canapé"],
    U: ["chaise", "fauteuil", "tabouret", "pouf"],
    D: ["chaise", "fauteuil", "canapé"],
    B: ["fauteuil", "canapé"],
  },
};

export const vocabulaireSemantique: Chapitre = {
  id: "vocabulaire-semantique",
  titre: "Vocabulaire sémantique et sémiotique",
  resume:
    "Glossaire commenté des termes de sens, de signe et de proposition (sème, sémème, phanicité, assertion, jugement, déixis, congruence, multi-ordinalité, communication, morphème, sémiosis…) et références de ce vocabulaire.",
  notions: [
    { id: "statut", nom: "Lire un glossaire d'auteur : termes reçus, termes détournés, néologismes" },
    { id: "semiotique", nom: "Sémiotique, sémantique, sémiosis ; syntaxe, sémantique, pragmatique (Morris, Carnap)" },
    { id: "symbole", nom: "Symbole : le symbolon grec, Peirce, Saussure, Jung" },
    { id: "denotation", nom: "Dénotation, connotation, extension, intension ; extensif et intensif" },
    { id: "enonciation", nom: "Énonciation et énoncé ; factitif, inchoatif, ingression" },
    { id: "phanicite", nom: "Phanicité, aphanisémie, domaines et phases de la sémiotisation, idéogone, insémanticité" },
    { id: "ambothese", nom: "Thèse, antithèse, antéthèse, ambothèse, parathétie ; antinomie et antithétie" },
    { id: "oppositions", nom: "Les sortes d'opposition : Aristote, antonymes, oppositions privatives" },
    { id: "assertion", nom: "Assertion, affirmation, jugement ; formes d'expression (axiome, postulat, théorème)" },
    { id: "quantification", nom: "Les quantificateurs et la classe vide : ∀, ∃ et leur dualité" },
    { id: "communication", nom: "Communication, discursif et intuitif, analogon, allégorie, performance" },
    { id: "congruence", nom: "Congruence, congruité, confluence, contractualité" },
    { id: "deixis", nom: "Déixis, déictique, indexicaux, topique" },
    { id: "semes", nom: "Sème, sémème, taxème, sémie ; sémanalyse et sémasynthèse ; subjection, relations verticales et horizontales" },
    { id: "morpheme", nom: "Morphème, phonème, lexème ; la chaîne des unités du sens" },
    { id: "multiord", nom: "Multi-ordinalité, règle des signes, double négation : un examen critique" },
    { id: "references", nom: "Les références du vocabulaire : Carnap, Lalande, Lupasco, Platon, Recanati, Wittgenstein…" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "termes-sens",
      titre: "Termes du sens et de la sémiose",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents du domaine ont dit ce qu'est un signe, comment on définit un mot, comment un nom touche une chose. Celui-ci est d'une autre nature : c'est un **glossaire commenté**. Il passe en revue, entrée par entrée, un lexique de sens, de signe et de proposition : le *Vocabulaire de métaphysique moderne* de Jean Alphonse (2004) et son complément, *Pour une métascience*. Ce lexique est déjà apparu ailleurs (voir la section « Vocabulaires spécialisés et néologisme » du chapitre « Définir, nommer, employer les mots ») ; ici, on le lit pour lui-même, et on le confronte à la sémantique, à la sémiotique et à la logique reçues.",
        },
        {
          b: "def",
          titre: "glossaire commenté",
          t: "Un **glossaire commenté** ne se contente pas de définir : pour chaque entrée, il distingue (1) le **sens reçu** du mot dans la discipline qui l'a forgé, (2) le **sens que l'auteur lui donne**, (3) l'**évaluation** de l'écart entre les deux, et (4) les **renvois** vers les chapitres où la notion est traitée à fond. C'est la méthode de ce chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Termes reçus, bien employés", t: "*Symbole*, *sème*, *morphème*, *assertion*, *déixis*, *sémiosis*, *extension*, *énonciation* : des mots de la philosophie ou de la linguistique, que l'auteur reprend pour l'essentiel dans leur sens usuel. On les explique, on leur donne leur histoire, on corrige ses petites erreurs." },
            { titre: "Termes reçus, détournés", t: "*Dénotation*, *connotation*, *congruence*, *contractualité*, *performance*, *apodictique* : le mot est connu, mais l'auteur lui prête un sens propre, parfois éloigné du sens reçu. Le piège est de lire l'un avec le sens de l'autre." },
            { titre: "Néologismes de l'auteur", t: "*Aphanisémie*, *ambothétie*, *antéthèse*, *parathétie*, *idéogone*, *sémasynthèse*, *théorétie*, *multi-ordinalité* : des mots forgés. Ils n'ont de sens que dans son système ; on les présente comme tels, sans les faire passer pour des termes de la discipline." },
          ],
        },
        {
          b: "piege",
          titre: "Ne pas importer le sens de l'auteur dans un autre texte",
          t: "Un néologisme ne se trouve ni dans Lalande ni dans un manuel de linguistique. Si tu écris « sémasynthèse » ou « ambothétie » dans une dissertation, dis que ce sont des termes d'Alphonse et définis-les. À l'inverse, quand l'auteur emploie *dénotation* ou *contractualité*, ne suppose pas qu'il parle comme Frege, Mill ou le droit des contrats.",
        },
        {
          b: "rem",
          titre: "Plusieurs notions de ce lexique sont traitées ailleurs",
          t: "Le chapitre ne répète pas ce qui est déjà dit. L'ataraxie et l'adiaphorie relèvent de la morale (voir le chapitre « Qu'est-ce que la philosophie morale ? »), la phanicité comme manifestation de l'être de la métaphysique (voir « L'être, l'existence et l'essence »), les trois modalités du jugement de la logique modale (voir « Nécessaire, possible, contingent »), le noème de Husserl de la philosophie de l'esprit (voir « Intentionnalité, croyance et contenu mental »). On ne garde ici que l'angle du **sens et du signe**.",
        },
        { b: "h", t: "Quatre mots rares : acmé, afférence, affin, agalméité" },
        {
          b: "cartes",
          items: [
            {
              titre: "Acmé",
              t: "Du grec *akmê*, « pointe », « sommet ». Le mot désigne le point culminant d'un développement, juste avant son déclin : l'*acmé* d'une fièvre en médecine, d'une civilisation en histoire. Les chronographes grecs en tiraient un usage curieux : Apollodore d'Athènes (IIe siècle avant notre ère) date un philosophe par son *acmé*, qu'il fixe conventionnellement à quarante ans. L'auteur l'emploie pour l'apogée d'un processus avant sa régression : un concept connaît son acmé avant son obsolescence (voir plus bas les trois phases de la sémiotisation).",
            },
            {
              titre: "Afférence",
              t: "Du latin *afferre*, « apporter ». En droit et en comptabilité, la part **afférente** est celle qui revient à quelqu'un ; en physiologie, un nerf **afférent** apporte l'influx *vers* le centre (il s'oppose à l'*efférent*). L'auteur dit **afférent** ce qui contribue au sujet pensé et le complète : les « sémanticités » qui éclairent ce qu'on examine. Ne confonds pas avec les **sèmes afférents** de François Rastier (*Sémantique interprétative*, 1987), traits de sens socialement attribués ou activés par le contexte, par opposition aux sèmes **inhérents** : la parenté est réelle, mais l'auteur ne cite pas Rastier.",
            },
            {
              titre: "Affin",
              t: "Du latin *affinis*, « voisin », « apparenté ». Deux choses sont **affines** quand elles ont des limites voisines ou des caractères analogues. Le mot est rare ; l'adjectif usuel est *affine* en géométrie (une application affine préserve le parallélisme) et le nom *affinité* en chimie et en psychologie. Il sert de mot-outil à l'auteur pour dire une ressemblance qui n'est pas une identité.",
            },
            {
              titre: "Agalméité",
              t: "Du grec *agalma* (de *agallein*, « faire honneur », « réjouir »), l'objet précieux qui réjouit, spécialement l'offrande, puis la **statue offerte à un dieu**. Le mot est chez Homère, Hérodote, Platon. Dans le *Timée* (37c), le monde est appelé *agalma* des dieux éternels, image faite pour eux. Dans le *Banquet* (215a-b), Alcibiade compare Socrate aux silènes de statuaire, laids au dehors et contenant à l'intérieur des *agalmata*, des figurines divines. Lacan en a fait le nom de l'objet précieux qu'on suppose caché dans l'autre (séminaire *Le transfert*, 1960-1961). L'**agalméité** de l'auteur désigne le caractère de ce qui rend visible, par une figure symbolique, un monde invisible : la statue est le lien entre les créatures et le divin.",
            },
          ],
        },
        {
          b: "rem",
          titre: "Sur le *Timée*",
          t: "La source cite le *Timée* sans passage ; c'est bien là (37c) que le monde est dit *agalma* des dieux. Le sens « statue » est postérieur au sens « joie, offrande » : ne retraduis pas tout *agalma* par « statue ».",
        },

        { b: "h", t: "Sémiotique, sémantique, sémiosis" },
        {
          b: "def",
          titre: "sémiotique et sémantique (sens reçu)",
          t: [
            "La **sémiotique** est la théorie générale des signes ; la **sémantique**, l'étude des significations. Le mot *sémantique* est forgé par le linguiste Michel Bréal, dont l'*Essai de sémantique* (1897) l'applique à l'évolution des sens des mots (voir le chapitre « Linguistique : naissance et courants (Dauzat) », section « Objections et écoles »). Le mot *sémiotique* remonte à Peirce ; Saussure disait *sémiologie* (voir « Le langage et le signe », section « Sémiologie et sémiotique »).",
            "Selon l'auteur, la sémantique est une **branche** de la sémiotique : elle étudie les significations « réduites aux systèmes de signes spécifiques des langues », alors que la sémiotique s'occupe de la théorie des significations elles-mêmes.",
          ],
        },
        {
          b: "histoire",
          titre: "Morris (1938) et Carnap (1942) : trois branches",
          t: [
            "Charles W. Morris (*Foundations of the Theory of Signs*, 1938) divise la sémiotique en trois branches selon la relation étudiée : la **syntaxe** (relation des signes entre eux), la **sémantique** (relation des signes à ce qu'ils désignent) et la **pragmatique** (relation des signes à ceux qui les emploient). Rudolf Carnap reprend la division dans son *Introduction à la sémantique* (*Introduction to Semantics*, 1942), en la liant à l'empirisme logique : la syntaxe est purement formelle, la sémantique introduit les notions d'extension et d'intension, la pragmatique tient compte du locuteur.",
            "Le contenu des trois dimensions et leur usage dans l'analyse d'une prédication sont développés dans le chapitre « Prédication et prétention à la validité » (section « Dimensions syntaxique, sémantique, pragmatique »). On ne les répète pas.",
          ],
        },
        {
          b: "def",
          titre: "sémiosis",
          t: [
            "La **sémiosis** (ou *sémiose*) est le processus par lequel quelque chose fonctionne comme signe. Pour Peirce, elle est irréductiblement **triadique** : un *representamen* (le signe), son *objet* et son *interprétant*, c'est-à-dire l'effet que le signe produit chez celui qui l'interprète (voir « Le langage et le signe », section « Sémiologie et sémiotique », pour le schéma).",
            "L'auteur en donne une définition qui juxtapose deux traditions : la sémiosis serait à la fois la fonction qui produit du sens entre signifiant et signifié (Saussure) et la connexion du réel jusqu'au sujet entre signifiant, objet et interprétant (Peirce). C'est un **mélange** : le schéma saussurien est à deux termes, le schéma peircien à trois, et leurs « signifié » et « interprétant » ne coïncident pas.",
          ],
        },
        {
          b: "piege",
          titre: "Signifié n'est pas interprétant",
          t: "Le signifié de Saussure est un concept associé à une image acoustique, dans le système de la langue. L'interprétant de Peirce est un autre signe qui traduit le premier et dont la production se poursuit sans fin : la sémiosis est illimitée. Quand un texte emploie « sémiosis » sans préciser le schéma, demande-toi lequel il suppose.",
        },

        { b: "h", t: "Symbole : du tesson à la convention" },
        {
          b: "histoire",
          titre: "Le *symbolon* grec",
          t: [
            "En grec ancien, un **symbolon** (de *syn-ballein*, « jeter ensemble », « mettre ensemble ») est un objet coupé en deux dont deux hôtes, deux partenaires ou deux cités conservent chacun une moitié : un tesson, un anneau, une tablette. Quand leurs descendants ou leurs envoyés rapprochent les deux morceaux et que la cassure s'ajuste, ils se reconnaissent et l'alliance est prouvée. C'est le **tessère d'hospitalité**. Platon en tire une image : dans le *Banquet* (191d), chaque homme est le *symbolon* d'un être autrefois coupé en deux.",
            "De là le sens ancien de **signe de reconnaissance** : la profession de foi (le « symbole des Apôtres », le « symbole de Nicée ») est ce que les croyants se récitent pour s'identifier entre eux. Le sens moderne, **signe renvoyant à autre chose**, vient de la même idée : un morceau qui n'a de sens qu'en rapport avec son complément.",
          ],
        },
        {
          b: "p",
          t: "Pour la **typologie de Peirce** (icône, indice, symbole), voir « Le langage et le signe », section « Le signe : nature et convention (Cratyle, Aristote, Hume) ». Retiens ici la définition : chez Peirce, le symbole est un signe qui renvoie à son objet **par une règle ou une habitude** ; le mot « arbre », un panneau de sens interdit, un drapeau en sont. Quatre précisions complètent ce que dit ce chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Saussure emploie le mot à l'inverse", t: "Dans le *Cours de linguistique générale* (1916), Saussure refuse d'appeler le signe linguistique un « symbole », parce que le symbole **n'est jamais tout à fait arbitraire** : il y a un reste de lien naturel entre le signe et la chose (la balance, symbole de la justice, ne pourrait pas être remplacée par n'importe quoi, un char par exemple). Chez Peirce, le symbole est au contraire le signe **le plus conventionnel**. Même mot, deux usages presque opposés." },
            { titre: "Jung", t: "Pour Carl Gustav Jung, le symbole exprime ce qui ne peut pas être dit autrement, et plonge dans l'inconscient collectif : il n'est pas un signe qu'on déchiffre, mais une image qui évoque plus qu'elle ne désigne. Le mot désigne alors un contenu psychique, non un signe conventionnel." },
            { titre: "Le symbole en logique et en mathématique", t: "Un **symbole** est tout signe d'un langage formel : $∧$, $∀$, $=$ sont des symboles logiques. Le mot n'a alors rien de mystérieux, et c'est le sens le plus fréquent dans les autres chapitres du site." },
            { titre: "La thèse de l'auteur", t: "Alphonse revient à l'étymologie et soutient que le symbole « édifie l'intelligence des buts communs » et scelle des alliances : chaque personne serait un tesson unique d'une réalité supra-personnelle, qui n'est lisible qu'au terme du rapprochement de tous. Les symboles sont à l'esprit (siège du vouloir) ce que les significations sont au mental (siège du savoir)." },
          ],
        },
        {
          b: "rem",
          titre: "Mise en garde de l'auteur",
          t: "Les mythes fondateurs qui scellent les alliances peuvent aussi servir à **manipuler**. L'auteur note que des meneurs rallient ainsi de faux prosélytes. La remarque est juste, et ne tient pas à sa doctrine : un symbole partagé rassemble, et c'est pourquoi il est un instrument de pouvoir. Voir, pour la fonction du symbole dans les objets, « Le langage et le signe » (fonction d'usage et fonction symbolique).",
        },
        {
          b: "ex",
          titre: "un panneau de sens interdit",
          t: "Un disque rouge barré d'une barre blanche ne ressemble pas à une interdiction (ce n'est pas une icône) et n'est pas causé par elle (ce n'est pas un indice) : il vaut par une **règle** du code de la route. C'est un symbole au sens de Peirce. Mais Saussure dirait que la couleur rouge et la barre ne sont pas tout à fait arbitraires, puisqu'elles évoquent le danger et la coupure : le « symbole » saussurien.",
        },

        { b: "h", t: "Dénotation, connotation, extension, intension" },
        {
          b: "p",
          t: "Quatre mots dont les sens se croisent. Le vocabulaire de l'auteur leur donne des renvois (« connotation → doxa/épistème », « dénotation → doxa/épistème », « déliquescence → phanicité ») qui ne disent rien par eux-mêmes ; il faut les dénouer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mill (1843)", t: "John Stuart Mill (*Système de logique*, I, II, 5) appelle **dénotation** le rapport d'un terme aux individus qu'il désigne et **connotation** le rapport aux attributs qu'il implique. Un nom général comme « homme » dénote tous les hommes et connote la corporéité, la vie, la raison. Un nom propre dénote sans connoter (voir « Sens, référence, vérité et signification », section « Le nom propre a-t-il un sens ? »)." },
            { titre: "Frege (1892)", t: "*Bedeutung*, traduit par « dénotation » ou « référence », est l'objet désigné ; le *Sinn* est le mode de présentation. La « dénotation » de Frege est donc ce que Mill nomme aussi dénotation, mais Frege ne parle pas de connotation (voir « Sens, référence, vérité et signification », section « Frege : sens et dénotation »)." },
            { titre: "Linguistique et sémiologie", t: "Louis Hjelmslev (*Prolégomènes à une théorie du langage*, 1943) puis Roland Barthes (*Éléments de sémiologie*, 1964) appellent **dénotation** le sens littéral et **connotation** un second sens, fait de valeurs associées : « rosé » dénote une couleur et connote la douceur, la féminité." },
            { titre: "L'auteur", t: "Alphonse définit la **dénotation** comme le concept, en référence objective, attaché à la totalité des éléments assemblés mentalement, et la **connotation** comme le concept, en référence subjective, attaché à des éléments particuliers participant de l'extériorité. Ni Mill, ni Frege, ni Hjelmslev ne reconnaîtraient leur terme : c'est un sens propre, proche de la distinction entre le tout visé et ses traits retenus." },
          ],
        },
        {
          b: "retenir",
          titre: "Les trois sens de « dénotation » à ne pas mêler",
          t: [
            "Chez Mill : l'ensemble des individus désignés par un terme (son extension).",
            "Chez Frege : la référence d'une expression, l'objet ou la valeur de vérité (*Bedeutung*).",
            "Chez Hjelmslev et Barthes : le sens littéral, opposé à la connotation (second sens, valeurs associées).",
          ],
        },
        {
          b: "def",
          titre: "extension et intension",
          t: [
            "L'**extension** d'un concept est l'ensemble des objets auxquels il s'applique ; son **intension** (ou *compréhension*) est l'ensemble des traits qu'il enferme. La *Logique* de Port-Royal (Arnauld et Nicole, 1662, I, 6) parle d'**étendue** et de **compréhension**. Plus un concept a de traits, moins il s'applique d'objets : « animal » a plus d'extension que « cheval », et moins de compréhension.",
            "Carnap (*Introduction à la sémantique*, 1942 ; *Signification et nécessité*, 1947) étend le couple aux prédicats et aux phrases : deux prédicats ont même extension s'ils s'appliquent aux mêmes choses (« animal à cœur » et « animal à reins », selon un exemple classique de Quine), mêmes intensions s'ils sont synonymes. La tradition arabe du manṭiq oppose de même ce qu'un terme vise (*māṣadaq*) et son sens (*mafhūm*) : voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ».",
          ],
        },
        {
          b: "piege",
          titre: "Le sens frégéen n'est pas l'intension",
          t: "L'intension, c'est un ensemble de traits attachés à un concept ; le *Sinn* de Frege est un mode de présentation, qui peut varier d'un locuteur à l'autre. Voir « Sens, référence, vérité et signification », section « le sens n'est pas l'intension, ni la définition ».",
        },
        {
          b: "p",
          t: "Deux mots voisins, à ne pas confondre avec *extension* : l'**extensivité** désigne, chez l'auteur, la propriété de ce qui produit l'extension, c'est-à-dire l'action d'étendre ou de s'étendre. L'**extensif**, lui, s'oppose à l'**intensif** en physique : une grandeur est **extensive** si elle s'additionne quand on réunit les systèmes (la masse, le volume), **intensive** si elle ne s'additionne pas (la température, la pression : deux litres d'eau à vingt degrés ne donnent pas quarante degrés). Kant distinguait déjà les grandeurs **extensives** (qu'on construit par composition de parties) et **intensives** (qui n'ont qu'un degré ; *Critique de la raison pure*, « Axiomes de l'intuition » et « Anticipations de la perception »).",
        },
        {
          b: "rem",
          titre: "« Intensément » contre « intensivement »",
          t: "L'auteur distingue **intensément** (en mode intensif voulu, prémédité) d'**intensivement** (en réponse tensorielle à ce qu'on subit), en avouant lui-même qu'il le fait « bien qu'évasivement ». L'usage courant est plus simple : *intense* dit un fort degré (un froid intense), *intensif* dit ce qui vise l'intensité par opposition à l'*extensif* (un cours intensif, une culture intensive). L'adverbe suit l'adjectif. La distinction de l'auteur est à lire comme sienne.",
        },

        { b: "h", t: "Énonciation et énoncé ; les entrées voisines" },
        {
          b: "def",
          titre: "énonciation et énoncé",
          t: [
            "L'**énonciation** est l'acte de produire un énoncé ; l'**énoncé** en est le résultat. La distinction est de la linguistique de l'énonciation, qu'Émile Benveniste a fondée (« L'appareil formel de l'énonciation », *Langages*, 17, 1970, repris dans *Problèmes de linguistique générale*, II, 1974) : l'énonciation est la mise en fonctionnement de la langue par un acte individuel d'utilisation. Tout énoncé garde des traces de son énonciation (« je », « ici », « maintenant » : voir plus bas la déixis).",
            "L'auteur parle d'**énoncement** : l'acte d'énoncer par lequel on exprime le sens de ce qu'on a à communiquer, dont le résultat est l'énoncé. C'est le même couple, sous un autre nom. Le glossaire ajoute **ensemblement**, qui désigne le résultat de l'action de réunir des parties apparentables (de là l'ensemble des mathématiques ; voir « Rappels de théorie des ensembles » dans la logique « Métathéorie »).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Hénades", t: "Chez Proclus (Ve siècle), les **hénades** (du grec *henas*, « unité ») sont des unités divines, intermédiaires entre l'Un absolu et la multiplicité des êtres ; elles sont exposées à partir de la proposition 113 des *Éléments de théologie*. Rien à voir avec les énoncés : le mot figure dans la même rubrique alphabétique." },
            { titre: "Ennéades", t: "Titre de l'œuvre de Plotin (IIIe siècle) : cinquante-quatre traités que son disciple Porphyre a répartis en six groupes de neuf (du grec *ennea*, « neuf »). L'éditeur a ainsi fixé l'ordre de lecture. Voir, pour l'Un de Plotin, le chapitre « Introduction à la métaphysique et son histoire »." },
          ],
        },

        { b: "h", t: "Faire faire et commencer : le factitif, l'inchoatif et l'ingression" },
        {
          b: "def",
          titre: "factitif (ou causatif)",
          t: [
            "Un verbe est **factitif** quand il exprime un **faire-faire** : le sujet ne réalise pas l'action, il la fait réaliser. « Marie fait venir Paul » : Marie est cause, Paul vient. « Il a fait construire une maison » : il n'a pas bâti lui-même. L'auteur y voit une modalité du prédicat d'action, dont le **prédicat reste le même** que dans le faire direct, mais dont les **sujets diffèrent** (un qui fait faire, un qui fait).",
            "Le français le marque par la périphrase *faire* + infinitif. D'autres langues l'ont dans la morphologie du verbe. En arabe, la forme II (*faʿʿala*) et la forme IV (*afʿala*) sont souvent causatives : *ʿalima*, « il a su », donne *ʿallama*, « il a fait savoir », c'est-à-dire « il a enseigné » ; *nazala*, « il est descendu », donne *anzala*, « il a fait descendre ». Le Coran dit des versets et des livres que Dieu les a fait descendre (*anzala*), et ce n'est pas la même chose que de les dire descendus.",
          ],
        },
        {
          b: "def",
          titre: "inchoatif et ingression",
          t: [
            "Un verbe ou un aspect est **inchoatif** quand il marque le **commencement** d'une action ou d'un état : *s'endormir* (commencer à dormir), *rougir* (devenir rouge), *vieillir*. Le latin avait un suffixe pour cela, *-sco* : *calere*, « être chaud », donne *calescere*, « commencer à être chaud ». Le français a gardé la trace dans les verbes du deuxième groupe (*-ir, -issons*), souvent inchoatifs. L'inchoatif s'oppose au **terminatif** (finir de) et au **duratif** (continuer à).",
            "Le mot **ingression** vient d'Alfred North Whitehead (*Science and the Modern World*, 1925, puis *Process and Reality*, 1929) : les « objets éternels » (couleurs, formes, relations) **entrent** dans les occasions actuelles qui en sont les réalisations. L'auteur en déduit, du seul caractère commençant de l'action du monde, l'inévitabilité d'une **finalité** : si le réel avance en réalisant des potentialités, il atteint un terme où elles sont épuisées. C'est un argument de son système, non une conséquence de la grammaire de l'inchoatif ; voir pour la finalité le chapitre « Finalité, ordre du monde et théodicée » du domaine « Philosophie de la nature ».",
          ],
        },
        {
          b: "rem",
          titre: "Un argument du commencement qui ne vaut pas en grammaire",
          t: "Dire qu'un événement a un commencement n'établit pas qu'il aura une fin : le glissement est celui de l'aspect grammatical au sort du monde. La question du commencement du monde dans le temps est traitée pour elle-même au chapitre « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature »).",
        },

        { b: "h", t: "Apparaître, signifier, s'effacer : phanicité et phases de la sémiotisation" },
        {
          b: "def",
          titre: "phanicité et aphanisémie",
          t: [
            "La **phanicité** (du grec *phainesthai*, « apparaître ») est le fait d'apparaître, de se manifester au monde, par opposition à ce qui était sans être manifesté. Elle ne se confond pas avec l'existence : une chose existe sans être manifestée, et le manifesté peut cesser de l'être. Le glossaire oppose la phanicité à la **déliquescence**, c'est-à-dire à ce qui disparaît et finit. Pour la face métaphysique de la notion, voir « L'être, l'existence et l'essence » ; on ne retient ici que la face sémiotique.",
            "L'**aphanisémie** (de *a-* privatif, *phanicité* et *sème*) désigne ce qui, existant, **ne peut pas devenir signifiant** dans telle actualisation. Un **sème** étant l'unité minimale de signification (voir plus bas), l'*aphanisémique* est donc un existant qui n'entre pas, pour l'instant, dans le système des significations. L'idée est que le sens **apparaît** : il y a un moment où il n'était pas encore là, un moment où il devient disponible, un moment où il cesse de l'être.",
          ],
        },
        {
          b: "p",
          t: "L'idée n'est pas étrangère à Frege, mais elle s'y présente à l'envers : un nom peut avoir un sens sans avoir de référent (voir « Sens, référence, vérité et signification », section « Frege : sens et dénotation »). Pour l'auteur, c'est aussi le cas contraire qui existe : un existant sans signification actuelle.",
        },
        { b: "h", t: "Les cinq domaines sémantiques" },
        {
          b: "p",
          t: "Pour donner une forme à la progression des significations, l'auteur dresse cinq « domaines » où se classent les sujets du travail mental. Ce sont des **catégories de son système**, et non des classes reconnues de la sémantique : on les lit comme une carte de ses concepts.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Ambosémantique", t: "Le moment où **rien n'est discriminé** et donc où rien n'est associable : le thétique et l'antithétique sont inséparés (statut « unaire »). C'est le « puits des références mentales » d'où peut sortir la discrimination sémiotique. Le renvoi « ambosémantique → aphanisémie » du glossaire signale cette origine." },
            { titre: "2. Endosémantique", t: "L'**ensemblement final plénier** de l'articulation des significations : la suite des « surdéterminants sémantiques » issus de la sémasynthèse. L'auteur espère que son formalisme puisse s'aborder par la multi-ordinalité." },
            { titre: "3. Mésosémantique", t: "L'**interface** : le conçu tel qu'il se présente à la conscience quand on combine, lie, réunit des significations. C'est la formation de l'*eidos* du « re-présenté »." },
            { titre: "4. Ectosémantique", t: "La **représentation consciente du senti** : on nomme ce qui ressort de l'information sur un contenu environnemental, l'assortiment des perceptions. C'est l'*eidos* de la représentation qui différencie les contenus du milieu." },
            { titre: "5. Asémantique", t: "La **classe vide de sémanticité**, sans que le vide soit celui de toute existence : des existants présumables restent hors du principe de sémantisation." },
          ],
        },
        { b: "h", t: "Les trois phases de la sémiotisation" },
        {
          b: "cartes",
          items: [
            { titre: "1. Phase phanisémique", t: "Un **sens nouveau apparaît**, et un autre disparaît : ce qui apparaît remplace un contenu « paradigmatique et mythique », vraisemblablement non nul." },
            { titre: "2. Phase sporosémique et matrisémique", t: "La **fécondité** (*sporosémie*, du grec *sporos*, « semence ») du sens déjà concrétisé et son **incubation** (*matrisémie*, de *matrix*, « matrice »). Le nouveau arrive d'abord par un **levier analogique** (voir l'*analogon*, plus bas), avant qu'on puisse l'asseoir sur des constructions idéelles conformes aux paradigmes de l'époque." },
            { titre: "3. Phase d'obsolescence", t: "Les formes construites et diffusées entre interlocuteurs, ainsi que les idées reçues, **vieillissent**. Cette phase permet l'évolution des idées, comme déconstruction critique jusqu'à la réduction en simples matériaux, que l'on peut retraiter." },
          ],
        },
        {
          b: "rem",
          titre: "Un modèle de l'histoire d'un concept",
          t: "Le schéma (naissance, diffusion, désuétude) rappelle la **vie d'un paradigme** chez Thomas Kuhn (*La structure des révolutions scientifiques*, 1962) : science normale, accumulation d'anomalies, crise, révolution (voir le chapitre « Paradigmes, incommensurabilité et choix des théories » du domaine « Philosophie des sciences »). L'auteur ne cite pas Kuhn et s'intéresse aux concepts plus qu'aux théories. Il rappelle aussi le changement de sens des mots décrit par Bréal (voir « Le mot, l'idée et le changement de sens (linguistique) »). Aucune de ces phases n'est datée ni mesurée : c'est un cadre, non une loi.",
        },
        { b: "h", t: "Idéogone et insémanticité" },
        {
          b: "def",
          titre: "idéogone",
          t: "Néologisme de l'auteur (du grec *idea* et *gonos*, « engendrement ») : un **énoncé qui engendre une signification nouvelle**. On le distingue d'un énoncé analytique, qui ne fait que déployer un sens déjà contenu dans ses termes. Exemples : une **métaphore vive** (Paul Ricœur, *La métaphore vive*, 1975, la dit capable d'étendre le sens des mots ; voir « Métaphore, exemple et rhétorique de la philosophie », section « Métaphore et objectivité »), ou une définition qui fait entrer un concept dans la science (voir « Définir, nommer, employer les mots », section « Définir en construisant le concept »).",
        },
        {
          b: "def",
          titre: "insémanticité (asémanticité)",
          t: [
            "L'**asémanticité** est le statut privatif d'existence sémantique ; est **insémantisé** ce qui est **privé de sens actuel**, mais non de la **possibilité** d'en recevoir, avec le temps. Une suite de signes d'une écriture non déchiffrée (le linéaire A crétois, par exemple) est insémantisée **pour nous** : elle avait un sens pour ses scripteurs, et en aura peut-être un pour nous quand on l'aura lue.",
            "Ne confonds pas avec le **non-sens**. Dans le *Tractatus* (4.461-4.4611), Wittgenstein appelle *sinnlos* (« dénué de sens ») les tautologies et les contradictions, qui ne disent rien du monde, sans être des non-sens ; *unsinnig* est le vrai non-sens, qui viole la grammaire logique (par exemple « Socrate est identique »). Gilbert Ryle appelle **erreur de catégorie** (*The Concept of Mind*, 1949) le fait de poser un terme dans une catégorie qui ne lui convient pas : chercher l'« esprit de l'université » à côté de ses bâtiments. Le terme vide (un nom sans porteur) est traité par la logique libre : voir « L'existence est-elle un prédicat ? ».",
          ],
        },
        { b: "h", t: "Super- et supra- : une règle de l'auteur" },
        {
          b: "p",
          t: "L'auteur forme de nombreux composés avec **super-** et **supra-**, et pose une règle : *super* marque un degré **plus élevé**, *supra* le degré **le plus élevé**. Ses composés sont *surâme*, *suprapersonnel*, *supramental*, *supraconscience*, *supracosmique*, *supradéterminisme*, *suprafonctionnel*, *supra-humain*, *supramatériel*, *suprapsychique*, *suprasémantique*. Aucun n'est défini à part : ce sont des **néologismes** qu'on lit à la lumière de la règle.",
        },
        {
          b: "rem",
          titre: "La règle et l'usage",
          t: "Le latin *super* veut dire « au-dessus de, au-delà de » et *supra* « en haut, plus haut » (d'où le renvoi *supra*, « ci-dessus », par opposition à *infra*). Le français d'aujourd'hui emploie *super-* pour l'excès ou l'éminence (*superproduction*, *supermarché*) et *supra-* pour la position au-dessus (*supranational*, *supraconducteur*). La graduation « plus » et « le plus » est donc une convention du glossaire, non une règle de la langue. Le français dit aussi *sur-* (*surdéterminant*, *surhomme*). Ces mots posent ce problème : un préfixe qui promet une échelle sans en donner la mesure.",
        },
        {
          b: "retenir",
          t: [
            "Un glossaire d'auteur se lit en séparant sens reçu, sens propre et néologisme.",
            "La sémantique étudie les significations, la sémiotique la théorie des signes ; Morris (1938) et Carnap (1942) distinguent syntaxe, sémantique et pragmatique ; la sémiosis de Peirce est triadique, celle de Saussure dyadique.",
            "Le *symbolon* est un tesson dont la moitié identifie un partenaire ; chez Peirce, un signe conventionnel ; chez Saussure, un signe jamais tout à fait arbitraire.",
            "« Dénotation » a trois sens : Mill (extension), Frege (référence), Hjelmslev et Barthes (sens littéral). L'extension d'un concept est l'ensemble de ses objets, l'intension l'ensemble de ses traits.",
            "L'énonciation est l'acte, l'énoncé le résultat ; le factitif est un faire-faire, l'inchoatif un commencement.",
            "Phanicité : le fait d'apparaître. Cinq domaines sémantiques, trois phases de sémiotisation : cadres propres à l'auteur. L'insémanticité n'est pas le non-sens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "these",
      titre: "Thèse, antithèse et antéthèse",
      blocs: [
        {
          b: "p",
          t: "Le grec *tithenai* signifie « poser ». Une **thèse** est ce qu'on pose ; une **antithèse**, ce qu'on pose contre elle. À partir de ce couple, Alphonse construit toute une famille de termes pour décrire la naissance du sens : on pose, on oppose, on réunit, on revient en deçà de l'opposition. Ce système a une idée juste, que la linguistique du XXe siècle a mise au centre : **un sens se définit par ce à quoi il s'oppose** (voir « Le langage et le signe », section « Saussure : signifiant, signifié, valeur, langue et parole », pour la valeur différentielle). Le reste est le vocabulaire de l'auteur.",
        },
        {
          b: "rem",
          titre: "La triade « thèse, antithèse, synthèse »",
          t: "Elle est souvent attribuée à Hegel. Elle vient de Fichte et fut popularisée au XIXe siècle ; Hegel parle plutôt de négation déterminée et de dépassement (*Aufhebung*). La question est traitée dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » (domaine « Théorie de la connaissance ») et dans « Introduction à la métaphysique et son histoire » : on ne la reprend pas.",
        },
        { b: "h", t: "Cinq termes pour un mouvement" },
        {
          b: "cartes",
          items: [
            { titre: "Antéthèse", t: "L'état **antérieur** (*ante-*) à la discrimination sémantique : ni la thèse, ni son antithèse, un état « présémantique » dans le processus qui établit la phanicité des sens. C'est le fond d'où le sens va sortir, quand on n'a encore rien posé ni opposé. Terme de l'auteur." },
            { titre: "Thèse et antithèse", t: "Le couple issu de la **fonction dualisatrice de la représentation mentale** : penser, c'est séparer ce qu'on pose de ce qu'on exclut. L'auteur y voit le « cursus précurseur » d'où surgissent les significations nouvelles." },
            { titre: "Ambothétie (ou ambothèse)", t: "Du latin *ambo*, « tous les deux ». Le sens **réunissant** la thèse et son antithèse : le signifié y surajoute, aux significations tenues séparément, celle d'une double nature fusionnée. Exemple : *ambisexué*, qui a l'un et l'autre sexe. Le glossaire renvoie à *aphanisémie* par le domaine ambosémantique (voir plus haut). Terme de l'auteur." },
            { titre: "Parathétie", t: "Du grec *para*, « à côté ». Est **parathétique** le sens qu'on « épingle » dans le voisinage synonymique d'une thèse. Si la thèse est « grand », sont parathétiques « vaste », « important », « considérable » : des sens qui ne coïncident pas avec elle et ne s'y opposent pas. Terme de l'auteur." },
            { titre: "Sémasynthèse", t: "La synthèse qui, à partir des oppositions établies, produit un signifié nouveau qui les subsume. C'est la réponse à la sémanalyse, qui sépare (voir plus bas, section « Unités du sens (sème, sémème, morphème) »)." },
          ],
        },
        {
          b: "def",
          titre: "ambiguïté et ambothèse",
          t: "L'**ambiguïté** est la propriété d'un mot ou d'une phrase qui a **deux sens** entre lesquels on hésite (« la petite brise la glace »). L'**ambothèse** est un **seul sens** qui englobe deux opposés. La différence est grande : dans l'ambiguïté, le locuteur doit choisir ; dans l'ambothèse, il ne le doit pas, car le sens contient les deux. Le premier est un défaut à lever (pour l'homonymie et l'ambiguïté des termes, voir « Concept et jugement » dans le manṭiq), le second est une richesse qu'on peut chercher.",
        },
        {
          b: "rem",
          titre: "Où l'on retrouve cette idée",
          t: "La **coïncidence des opposés** est un thème ancien : Héraclite, pour qui la route qui monte et celle qui descend sont une seule et même route, puis Nicolas de Cues (*De la docte ignorance*, 1440), pour qui les contraires coïncident en Dieu. Chez Hegel, l'*Aufhebung* « supprime et conserve » à la fois. Aucune de ces traditions n'est citée par l'auteur ; elles aident à situer son idée. Le mot « ambosémantique » est parent du *tiers inclus* de Lupasco (voir plus bas, « Références »).",
        },

        { b: "h", t: "Antinomie et antithétie" },
        {
          b: "p",
          t: "Dans le glossaire, « antinomie » renvoie à **antithétie**. Les deux mots désignent des choses voisines et pourtant distinctes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Antinomie", t: "Situation d'un discours où l'on avance une proposition **et son contraire**, ou, plus généralement, où deux conceptions s'opposent. Chez Kant (*Critique de la raison pure*, « Dialectique transcendantale », livre II, chap. 2), les **antinomies de la raison pure** sont quatre couples de thèses contraires que la raison peut chacune démontrer en apparence. La première : le monde a un commencement dans le temps et une limite dans l'espace (thèse) ; il n'en a aucun (antithèse). Pour la discussion sur le fond, voir le chapitre « Création du monde : ḥudūth et qidam »." },
            { titre: "Antithétie", t: "L'**opposition terminologique des signifiés**, en tant qu'elle repose sur la fonction dualisatrice. Ce n'est pas un conflit entre deux thèses, mais la relation entre un signifié et son opposé dans le système : *chaud* et *froid* sont antithétiques." },
            { titre: "Antonymie", t: "La relation entre deux mots de sens opposé. L'auteur la définit ainsi : deux signifiés sont antonymiques quand, l'un étant présent, l'autre, absent, représente sa négation. Il précise que cette négation n'est **pas privative**, mais une complémentarité (voir la typologie plus bas)." },
          ],
        },
        {
          b: "p",
          t: "L'auteur ajoute, à propos de l'antithétie, un **principe de variabilité sémiotique** : les *prédicaments* (les attributions faites aux choses) se tiennent à l'interface de l'être et du non-être, et répondent au devenir, qui est « paraître être » et « non paraître être ». De là, la diversité indéfinie des attributions suppose un **signifiant unicitaire absolu**, qui ne soit pas relativisable. Traduit en termes plus simples : tout ce qui est attribué à une chose est relatif et varie ; pour que cette variation ait un sens, il faut un terme fixe qui ne varie pas. C'est une forme de l'argument qui monte du relatif à l'absolu (voir, pour sa version métaphysique, « Nécessaire, possible, cause et Dieu comme Être nécessaire »). Chez l'auteur, il est posé comme principe, et non démontré.",
        },

        { b: "h", t: "Les sortes d'opposition" },
        {
          b: "histoire",
          titre: "Aristote, Catégories 10",
          t: [
            "Aristote (*Catégories*, 10, 11b17 sq.) distingue **quatre manières** d'être opposés : comme des **relatifs** (le double et la moitié : l'un ne se pense pas sans l'autre), comme des **contraires** (le bon et le mauvais, le blanc et le noir), comme la **privation** et la **possession** (la cécité et la vue), comme l'**affirmation** et la **négation** (« il est assis », « il n'est pas assis »). Les contraires peuvent avoir un intermédiaire (entre blanc et noir, il y a le gris) ou non (entre pair et impair, rien). L'affirmation et la négation ne laissent aucun intermédiaire : l'une est vraie et l'autre fausse.",
            "La **privation** est subtile : on ne dit « aveugle » que d'un être qui, par nature, devrait voir. Une pierre n'est pas aveugle. Un être qui n'a pas encore atteint l'âge où il devrait voir ne l'est pas non plus. Voilà pourquoi l'auteur, comme Aristote, insiste sur la « privation en existence ».",
          ],
        },
        {
          b: "p",
          t: "Pour les **contradictoires**, les **contraires**, les **subcontraires** et leur carré, voir le chapitre « Le carré logique et l'hexagone » de la logique « Syllogistique » ; pour les conditions exactes de la contradiction selon les logiciens arabes (les huit unités), le chapitre « La contradiction » de la logique « La logique arabe classique (manṭiq) ». On ne les répète pas ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Scalaires (droite et gauche, haut et bas, froid et chaud)", t: "Selon l'auteur, deux pôles d'une échelle graduée. Dans la linguistique, on dit **antonymes graduables** : il existe des degrés entre eux (tiède entre chaud et froid), et nier l'un n'affirme pas l'autre (« pas chaud » n'est pas « froid »)." },
            { titre: "Polaires (mâle et femelle, positif et négatif, yin et yang)", t: "Deux pôles d'une même chose, qui ne se pensent pas l'un sans l'autre." },
            { titre: "Contradictoires (marié et célibataire)", t: "Deux termes dont **l'un et un seul** s'applique : nier l'un affirme l'autre. Ce sont les antonymes **complémentaires**. Remarque : l'opposition ne vaut que dans un domaine donné (un enfant n'est ni marié ni célibataire)." },
            { titre: "Contraires (monter et descendre)", t: "Deux termes qui s'excluent sans épuiser les cas : on peut ni monter ni descendre. Les linguistes parlent d'opposés **directionnels** (monter et descendre, aller et venir)." },
            { titre: "Réciproques (acheter et vendre, bon et méchant)", t: "Les **réciproques** (ou *converses*, selon John Lyons, *Semantics*, 1977) se définissent l'un par l'autre : si A achète à B, alors B vend à A. L'exemple « bon et méchant » est une erreur : ce sont des **contraires graduables**, non des réciproques." },
          ],
        },
        {
          b: "histoire",
          titre: "Trubetzkoy et les oppositions phonologiques",
          t: "Nikolaï Troubetzkoy (*Principes de phonologie*, 1939) classe les oppositions entre sons en trois types, qui rappellent la division d'Aristote. **Privative** : l'un des termes a une marque que l'autre n'a pas (le /b/ est sonore, le /p/ non). **Graduelle** : les termes sont les degrés d'une même propriété (voyelles à ouverture croissante, /i/, /e/, /a/). **Équipollente** : les deux termes sont logiquement équivalents, sans que l'un soit la marque de l'autre (/p/ et /t/). On voit comment la logique des oppositions passe de l'ontologie d'Aristote à la linguistique structurale.",
        },
        {
          b: "def",
          titre: "immatériel et amatériel : une distinction de l'auteur",
          t: [
            "L'auteur distingue deux négations de « matériel ». L'**immatériel** s'oppose **de façon complémentaire** au matériel : ce sont des états d'être, d'avoir, de faire, qui existent dans un **autre ordre**, non matériel. L'**amatériel** exprime la **privation** : le défaut de matérialité là où elle pourrait être.",
            "Cette distinction suit le préfixe (*in-* latin, *a-* grec privatif), mais le français ne s'y tient pas : *immatériel* dit aussi « sans importance » (*immaterial*, en anglais). C'est une convention du glossaire, à lire comme telle. Elle sert à appliquer aux **états** ce que la logique dit des propositions : être non-F n'est pas être autre que F.",
          ],
        },
        {
          b: "piege",
          titre: "« Non-F » n'est pas « privé de F »",
          t: "Dire qu'une chose n'est pas rouge ne dit pas qu'elle est privée de rouge : un nombre n'est pas rouge sans être privé de couleur. La privation suppose que la chose soit **apte** à avoir la propriété. C'est la leçon d'Aristote, et c'est aussi l'écart entre l'**immatériel** (un autre ordre) et l'**amatériel** (une carence) de l'auteur.",
        },

        { b: "h", t: "Contractualité, contradistinction, contratfactuel" },
        {
          b: "p",
          t: "Alphonse tire de la thèse et de l'antithèse un mot qui ne vient pas du droit mais d'un mouvement de la pensée. Il enchaîne trois étapes : (1) l'**instance contradictive**, faite d'objections et de contradictions, qui sépare et caractérise ; (2) l'**instance contradictoire**, qui rassemble les contradicteurs, les contradictoires et les contraires, et fixe à un moment donné ce qui est à atteindre entre eux ; (3) la **contractualité**, qui rapproche les parties dans un dessein commun.",
        },
        {
          b: "def",
          titre: "contractualité",
          t: "Chez l'auteur, la **contractualité** est la spécificité du pouvoir dans l'action avec effet attendu : des parties **douées de volonté**, liées par un contrat qui peut être **tacite ou implicite**, coordonnent leurs actions vers un **but commun**, à l'opposé des dépenses qui arrivent au hasard (puissances « réactives »). La **contradistinction** est la relation d'opposition d'où ressort la thèse par rapport à son antithétie, formée de tout autre. Le **contratfactuel** est « ce qui est de l'ordre du fait sous contrat rendant dépendantes les parties à l'obtention d'un tout ».",
        },
        {
          b: "piege",
          titre: "Ni contrat juridique, ni contrefactuel",
          t: "La **contractualité** de l'auteur n'est pas le contrat du droit, ni la théorie du contrat social (Hobbes, Locke, Rousseau : voir « Définir, nommer, employer les mots », section « Définir en construisant le concept »). Le **contratfactuel** ressemble au **contrefactuel** de la logique (« si Hannibal avait marché sur Rome, … »), mais il est tout autre : le contrefactuel parle de ce qui aurait pu être, le contratfactuel de ce qui est lié par un but. Pour le premier, voir la logique « Logique conditionnelle ».",
        },
        {
          b: "p",
          t: "La loi de pensée qu'il en tire est un **parallélisme** : « si condition d'éloignement, d'opposition, d'analyse, alors potentialité de rapprochement et de synergie ». Autrement dit, ce qu'on a séparé par la sémanalyse peut être recomposé par la sémasynthèse. C'est une idée qu'on rencontre aussi dans la méthode dialectique (voir « La démonstration dialectique et la rationalité »). Elle est opposée à la position **philodoxique** : celle de qui se contente d'une opinion prise dans l'alternative des deux aspects opposés de l'expérience, sans se soucier de ce qui les relie.",
        },
        {
          b: "retenir",
          t: [
            "Antéthèse : l'état avant toute discrimination ; thèse et antithèse : le couple issu de la dualisation ; ambothétie : un sens qui contient les deux opposés ; parathétie : un sens voisin de la thèse.",
            "Ambiguïté (deux sens, choisir) et ambothèse (un sens, deux opposés) ne se confondent pas.",
            "Aristote distingue quatre oppositions : relatifs, contraires, privation et possession, affirmation et négation. Trubetzkoy en fait trois pour les sons : privative, graduelle, équipollente.",
            "Contradictoires (complémentaires) : l'un et un seul ; contraires : pas les deux, mais peut-être aucun ; réciproques : l'un se définit par l'autre ; bon et méchant sont graduables, non réciproques.",
            "La contractualité de l'auteur est un travail coordonné de parties vers un but, sans rapport avec le contrat juridique ni le contrefactuel.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "assertion",
      titre: "Assertion, affirmation, jugement",
      blocs: [
        {
          b: "p",
          t: "Trois mots qu'on emploie souvent l'un pour l'autre : **asserter**, **affirmer**, **juger**. Ils recouvrent pourtant trois niveaux : un **acte** (poser quelque chose comme vrai), une **qualité** de proposition (ce qui s'oppose à la négation), une **opération** de l'esprit (rapporter un prédicat à un sujet). L'auteur propose de les ranger ; ce qui suit éclaire sa proposition et la corrige quand il le faut.",
        },
        { b: "h", t: "L'assertion comme acte : Frege" },
        {
          b: "histoire",
          titre: "Le trait du jugement (Idéographie, 1879)",
          t: [
            "Frege, dans l'*Idéographie* (*Begriffsschrift*, 1879, § 2), sépare le **contenu** qu'on peut juger de l'**acte** de le juger vrai. Il met devant le contenu un trait horizontal (le trait de contenu), puis, pour affirmer ce contenu, un petit trait vertical à son extrémité : le **trait du jugement** (*Urteilsstrich*), d'où le signe $⊢$. Écrire le contenu seul, c'est le **considérer** sans le poser ; écrire $⊢$ devant lui, c'est l'**asserter**. La distinction se retrouve dans l'article « La pensée » (*Der Gedanke*, 1918) : on **saisit** une pensée, on **juge** qu'elle est vraie, on **manifeste** ce jugement, et la manifestation du jugement est l'assertion.",
            "Dans les *Principia Mathematica* (Whitehead et Russell, 1910-1913), le signe $⊢$ garde cet usage : « il est vrai que ». La logique moderne en fait le signe de la **dérivabilité** (voir le chapitre « Langage et métalangage » de la logique « Métathéorie ») : $Γ ⊢ φ$ dit que $φ$ se démontre à partir de $Γ$. Le fil est le même : poser que quelque chose est le cas **et** que cela se justifie.",
          ],
        },
        {
          b: "rem",
          titre: "Contenu et force",
          t: "Peter Geach (« Assertion », *Philosophical Review*, 1965) souligne le problème qu'on en tire : dans « si p alors q », la proposition p **n'est pas assertée**, elle est seulement considérée. Le contenu est donc le même dans « p » et dans « si p alors q », mais la **force** diffère. Il faut distinguer ce qui est dit de la manière dont on le dit. Les actes de langage reprennent ce point : voir le chapitre « Actes de langage, implicature et communication ». Pour les énoncés que Panis exclut de la prétention à la validité (questions, hypothèses), voir « Prédication et prétention à la validité », section « Ce qui échappe à la validité ».",
        },
        { b: "h", t: "Le classement de l'auteur" },
        {
          b: "cartes",
          items: [
            { titre: "Assertion (asserter)", t: "L'**énoncé d'un jugement posé comme vérité de fait**. Il peut être donné pour plus ou moins vrai. Il invoque des raisons *de facto*, c'est-à-dire tirées de l'expérience." },
            { titre: "Affirmation (affirmer)", t: "Le **préjugement d'opinion**, donné seulement comme proposition qui s'oppose à la négation. Elle invoque, selon l'auteur, des raisons *de jure*." },
            { titre: "Assurectif", t: "Mot de l'auteur : le **déclaratif d'assurance**, en tant que certitude, soit sous la modalité de l'assertion, soit sous celle de l'affirmation. C'est ce qui porte l'engagement du locuteur." },
          ],
        },
        {
          b: "p",
          t: "Dans l'usage reçu, la distinction est autre. En logique, l'**affirmation** désigne la **qualité** d'une proposition : les propositions A (« tout S est P ») et I (« quelque S est P ») sont dites **affirmatives**, E et O sont **négatives** (voir le chapitre « Les propositions catégoriques » de la logique « Syllogistique », et « Les propositions » du manṭiq). Chez Kant, l'**assertorique** est une **modalité** du jugement (voir « Nécessaire, possible, contingent »), non une manière d'invoquer des raisons. Quant aux mots *affirmer* et *asserter* dans la littérature de langue anglaise (*to affirm*, *to assert*), ils sont à peu près synonymes.",
        },
        {
          b: "piege",
          titre: "« De droit » n'est pas « apodictique »",
          t: "L'auteur rattache l'affirmation aux raisons *de jure* et renvoie à l'**apodictique** comme « jugement de droit ». Chez Kant, l'apodictique est le jugement **nécessaire**, et la distinction *quid facti* / *quid juris* (qu'est-ce qui est le cas ? de quel droit le dit-on ?) appartient à la **déduction transcendantale** (*Critique de la raison pure*, A 84 / B 116), non à la table des jugements. Les deux idées se touchent : un jugement nécessaire est justifié par la raison seule, non par l'expérience. L'équivalence « apodictique = de droit » est une approximation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Apophantique", t: "Du grec *apophansis*, « manifestation ». Le *logos apophantikos* d'Aristote est le **discours qui énonce** quelque chose du vrai ou du faux (*De l'interprétation*, 4-5) : « il pleut » est apophantique ; la prière (*euchê*) est un discours, mais pas apophantique, car elle n'est ni vraie ni fausse. C'est le genre de tout ce qui est asserté." },
            { titre: "Assertorique", t: "Le jugement qui pose un fait : « Socrate est assis ». Il est vrai ou faux selon ce qui est." },
            { titre: "Apodictique", t: "Du grec *apodeiktikos*, « qui démontre ». Le jugement avancé comme **nécessairement vrai** par la logique : « la somme des angles d'un triangle plan est de deux droits »." },
          ],
        },
        {
          b: "piege",
          titre: "Apophantique et apophatique",
          t: "*Apophantique* (de *apophansis*, énoncé) n'est pas *apophatique* (de *apophasis*, négation). Le second désigne la voie de la théologie dite négative, qui approche l'inconnu en niant de lui les attributs du connu ; la **cataphase** est la voie contraire, qui affirme des attributs. L'auteur emploie les deux mots côte à côte, et la ressemblance les rapproche à tort. Les trois sortes de propositions de la table ne sont pas du même ordre : l'**apophantique** est le genre, l'**assertorique** et l'**apodictique** sont deux modes à l'intérieur.",
        },
        { b: "h", t: "Axiome, postulat, théorème, prémisse : les formes de l'expression" },
        {
          b: "p",
          t: "L'auteur énumère les « formes d'expression » que prend une proposition dans un raisonnement. Voici chacune, avec sa définition reçue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Axiome", t: "Du grec *axiôma*, « ce qui est jugé digne ». Proposition admise sans preuve parce qu'elle est tenue pour évidente. Aristote (*Seconds analytiques*, I, 2) le distingue de la **thèse** : l'axiome est ce qu'il faut posséder pour apprendre quoi que ce soit, la thèse un principe propre à une science. Exemple d'Euclide (*Éléments*, I, « notions communes »), repris par l'auteur : le tout est plus grand que la partie." },
            { titre: "Postulat", t: "Du latin *postulare*, « demander ». Proposition qu'on **demande** d'admettre pour pouvoir continuer. Euclide pose cinq postulats ; le cinquième, sur les parallèles, est resté le plus discuté, et c'est en le niant qu'on a obtenu les géométries non euclidiennes (Lobatchevski, Bolyai, Riemann)." },
            { titre: "Théorème", t: "Proposition **démontrée** à partir d'axiomes et de postulats. Le mot a un singulier, contrairement à ce que laisse entendre la remarque de la source (« pas de singulier ») : on dit un théorème, des théorèmes." },
            { titre: "Prémisses et conclusion", t: "Dans un syllogisme, deux prémisses (la majeure, qui contient le grand terme ; la mineure, qui contient le petit) mènent à une conclusion : voir « Le syllogisme catégorique »." },
            { titre: "Théorie et théorétie", t: "La **théorie** est un assemblage mental abstrait qui s'applique à l'expérience du monde ; la **théorétie**, mot de l'auteur, porte sur la théorisation elle-même, à un niveau supérieur. La notion est exposée dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »." },
            { titre: "Projet", t: "Du latin *pro-icere*, « jeter en avant ». Pour l'auteur, une **construction mentale**, assemblage d'éléments d'action susceptibles de conduire à une réalisation. Le projet est à l'action ce que la théorie est à l'expérience." },
          ],
        },
        {
          b: "rem",
          titre: "Axiome et postulat aujourd'hui",
          t: "En mathématiques modernes, la différence entre axiome et postulat tend à disparaître : les axiomes d'une théorie, ceux de la théorie des ensembles, ceux de l'arithmétique, sont simplement les propositions dont on part (David Hilbert, *Fondements de la géométrie*, 1899). On dit encore « postulat » dans l'ancien vocabulaire. Pour les systèmes d'axiomes et la façon dont on les compare, voir « Les systèmes axiomatiques » de la logique « Logique propositionnelle ».",
        },
        { b: "h", t: "Univoque, équivoque, analogique" },
        {
          b: "p",
          t: "L'auteur définit **univoque** comme « nommer une seule chose de manière déterminée », **équivoque** comme le cas où plusieurs sens peuvent convenir dans le contexte, et **analogique** comme « comme si… » : évoquer un cas d'espèce apparentable. La tradition logique est plus précise. Le manṭiq distingue l'univoque (*mutawāṭiʾ*), l'homonyme (*mushtarak*) et le terme qui s'applique par degrés (*mushakkik*) : voir « Concept et jugement » dans « La logique arabe classique (manṭiq) ».",
        },
        {
          b: "ex",
          titre: "« sain » : l'exemple d'Aristote et de Thomas",
          t: [
            "Aristote (*Métaphysique*, Γ 2, 1003a33 sq.) fait de **« sain »** le cas type d'un mot qui se dit en plusieurs sens **par rapport à un terme premier** (*pros hen*) : il y a de l'air sain, un animal sain, un remède sain, un teint sain. L'animal est sain par sa santé (sens premier) ; le remède, parce qu'il la **procure** ; l'air, parce qu'il la **conserve** ; le teint, parce qu'il en est le **signe**. Thomas d'Aquin (*Somme de théologie*, I, q. 13, a. 5) en tire l'**analogie d'attribution** : le mot s'applique d'abord à un terme principal, ensuite aux autres, selon leur rapport à lui.",
            "L'analogique n'est donc pas un simple « comme si » : le mot n'est ni univoque (il n'a pas le même sens partout) ni équivoque (il ne change pas au hasard) ; il est ordonné à un sens premier.",
          ],
        },
        { b: "h", t: "Ataraxie et ataxie" },
        {
          b: "p",
          t: "L'entrée « ataraxie » du glossaire renvoie à *adiaphorie* ; elle est expliquée dans le chapitre « Qu'est-ce que la philosophie morale ? ». Ce qui concerne le **jugement** est le lien avec la suspension de l'assentiment : pour Pyrrhon et ses héritiers (Sextus Empiricus, *Esquisses pyrrhoniennes*, I), l'*épochè* (suspension du jugement) amène l'*aphasia* (le refus d'asserter) puis l'*ataraxie* (l'absence de trouble). **Ne rien asserter** est la conduite par laquelle le sceptique évite le trouble de l'affirmation. Voir « Scepticisme, doute et relativisme » (domaine « Théorie de la connaissance »).",
        },
        {
          b: "def",
          titre: "ataxie",
          t: "Du grec *ataxia*, « désordre » : le privatif (*a-*) de *taxis*, « ordre, arrangement ». Le glossaire note, comme exemples de dispositions ordonnées, la **taxie**, la **syntaxie** (ou syntaxe, l'ordre de la phrase), l'**eutaxie** (le bon ordre) et la **taxiarchie** (le commandement d'un corps de troupes : le *taxiarque* athénien conduisait les hoplites de sa tribu). En médecine, l'**ataxie** est le défaut de coordination des mouvements. Le mot *syntaxe* revient dans le domaine du langage (voir « Grammaire, logique et norme (linguistique) »).",
        },
        { b: "h", t: "Les « modalités existentielles » : ∃, ∀, la classe vide" },
        {
          b: "p",
          t: "L'auteur range les quantificateurs « il existe » ($∃x$) et « pour tout » ($∀x$) parmi des « modalités existentielles ». Ce rapprochement est utile, à condition d'en voir la limite : les quantificateurs ne sont pas des **modalités** au sens strict (nécessaire, possible), qui sont des opérateurs sur les phrases dans des logiques à mondes possibles. Ils ont pourtant la même structure : le « nécessaire » est « vrai dans tous les mondes possibles » (Leibniz), le « possible » est « vrai dans un monde au moins ». La dualité des deux est la même que celle des quantificateurs.",
        },
        {
          b: "formule",
          f: "∀x F(x) ↔ ¬∃x ¬F(x)",
          l: "po",
          legende: "Dire que tout est $F$, c'est dire qu'il n'existe rien qui ne soit pas $F$. Pour la dualité et les pièges qu'elle cache, voir « Les quantificateurs » de la logique « Logique des prédicats » ; pour sa version modale, « Le langage modal » (□ et ◇) et « La sémantique de Kripke ».",
        },
        {
          b: "p",
          t: "La **classe vide** est celle à laquelle rien n'appartient : $¬∃x F(x)$ se lit « quand rien n'est $F$ ». Les logiciens de la tradition ne lui accordaient pas de place, parce que « tout S est P » supposait qu'il y a des S ; la logique moderne la traite sans cette hypothèse (voir « Les diagrammes de Venn », qui pose la question de l'existence, et « Les présupposés d'existence » dans la logique « Logique libre »).",
        },
        {
          b: "retenir",
          t: [
            "Frege sépare le contenu et l'acte d'asserter ; le trait $⊢$ marque l'assertion, et la logique moderne l'a repris pour la dérivabilité. Geach en tire la distinction de la force et du contenu.",
            "Chez l'auteur : assertion (jugement posé comme vérité de fait, *de facto*), affirmation (opposée à la négation), assurectif (déclaratif d'assurance). Dans l'usage reçu, l'affirmation est une qualité de proposition et l'assertorique une modalité kantienne.",
            "Apophantique est le genre ; assertorique et apodictique sont deux modes. Apophantique n'est pas apophatique.",
            "Axiome : admis sans preuve ; postulat : demandé ; théorème : démontré (il a un singulier) ; analogique : pour un terme premier (« sain »).",
            "Ataraxie et suspension de l'assertion vont ensemble chez les pyrrhoniens ; l'ataxie est le désordre. $∀x$ et $∃x$ sont duaux, comme le nécessaire et le possible.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "communication",
      titre: "Communication et analogon",
      blocs: [
        {
          b: "p",
          t: "Dans le glossaire, trois entrées renvoient à **communication** : *analogon*, *dimyonie*, *discursif*. L'entrée est longue, et elle contient plus qu'une théorie de la communication : elle contient une théorie de l'*intercommunication des valeurs*. On la déplie en suivant ses concepts.",
        },
        {
          b: "def",
          titre: "communication (selon l'auteur)",
          t: [
            "La **communication** est un **échange informant**, inséparable de la production de sens. Même quand elle passe par un canal physique (la voix, la mimique, l'écrit), elle est essentiellement **intersubjective** et ne relève directement que de la psychologie, à la différence de ses extensions instrumentales (le téléphone, le réseau). Son niveau est limité par trois choses.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le référent", t: "Les « défauts de performance du discours » : ce dont on parle, et la façon dont le discours y atteint ou n'y atteint pas." },
            { titre: "L'expression", t: "Les protocoles d'échange langagier : la manière dont on reconnaît le contenu des signes." },
            { titre: "La représentation", t: "Le niveau des significations acquises par les participants, les **actants** de la communication." },
          ],
        },
        {
          b: "p",
          t: "Les trois niveaux recoupent le triangle d'Ogden et Richards (voir « Le langage et le signe », section « Le signe : nature et convention (Cratyle, Aristote, Hume) ») : le **référent** est la chose, l'**expression** le symbole, la **représentation** la pensée. On trouvera d'autres modèles, plus connus, de la communication (le schéma du code de Shannon et Weaver, 1948-1949 ; les six fonctions de Jakobson) au chapitre « Actes de langage, implicature et communication ». Ce qui fait l'originalité de l'auteur est qu'il adosse la communication à une **compétence** : la **compétence discursive**, faculté d'énoncer, qui dépend de la pratique des signes entre eux (la *contextualité*) et de l'imagination qui sert à interpréter.",
        },
        {
          b: "rem",
          titre: "Compétence et performance",
          t: "Noam Chomsky oppose la **compétence** (le savoir implicite qu'un locuteur a de sa langue) à la **performance** (l'emploi qu'il en fait ; *Aspects de la théorie syntaxique*, 1965). Dell Hymes y ajoute la **compétence de communication** (1972) : savoir ce qu'il convient de dire, à qui, dans quelle situation. La « compétence discursive » de l'auteur est de ce second type. Voir « Langage, pensée, cognition et traduction » pour Chomsky.",
        },
        { b: "h", t: "Discursif et intuitif" },
        {
          b: "def",
          titre: "discursif et intuitif",
          t: [
            "**Discursif** (du latin *discurrere*, « courir çà et là ») : qui procède **par étapes**, d'une chose à une autre, pour apercevoir des conséquences. **Intuitif** (de *intueri*, « regarder ») : qui saisit **d'un seul coup**, sans appui de la réflexion. L'auteur les distingue pour dire que la compétence discursive n'est pas intuition : on passe d'une chose à une autre en vue d'apercevoir des conséquences, et c'est cela que l'intuition fait sans support.",
            "Kant fait de l'entendement humain un entendement **discursif** (il pense par concepts, qui sont des règles) et de l'intuition une réceptivité (*Critique de la raison pure*, B 93 et B 145) ; il imagine un entendement **intuitif**, qui produirait ses objets en les pensant, et que seul Dieu aurait. Descartes (*Règles pour la direction de l'esprit*, règle III) oppose l'**intuition** (« conception ferme d'un esprit pur ») à la **déduction**, qui procède par une suite continue. La philosophie arabe a un mot pour la saisie immédiate du moyen terme dans un syllogisme : Ibn Sīnā l'appelle *ḥads*, l'intuition rapide qui dispense du travail de la réflexion.",
          ],
        },
        { b: "h", t: "L'analogon : exemples, analogies, allégories" },
        {
          b: "def",
          titre: "analogon",
          t: [
            "Un **analogon** est un **signifié sur lequel on s'appuie** pour exprimer un sens nouveau, parce que la ressemblance avec lui éclaire ce qu'on veut dire. L'auteur en fait le moyen de la **compréhension épistémique** (celle qui porte sur le savoir) : les **exemples** illustrent le cas particulier, les **analogies** procèdent par significations connexes.",
            "Une **analogie** est la ressemblance de deux rapports : a est à b comme c est à d (le poumon est à l'organisme ce que la voile est au navire). Aristote en fait le fondement d'un type de métaphore (*Poétique*, 21) ; Sartre emploie *analogon* dans un autre sens, celui de la matière (la photographie, le portrait) qui sert de substitut à l'objet absent dans l'image (*L'imaginaire*, 1940).",
          ],
        },
        {
          b: "p",
          t: "Le rôle de l'exemple dans le raisonnement philosophique est étudié dans le chapitre « Métaphore, exemple et rhétorique de la philosophie ». Retiens ici sa fonction dans la communication : l'exemple et l'analogie sont des **leviers**. Ils permettent de partir de ce que l'interlocuteur sait pour l'amener à ce qu'il ne sait pas. L'auteur y revient dans sa théorie des phases : le nouveau arrive d'abord « par le levier analogique » (voir plus haut, les trois phases de la sémiotisation).",
        },
        {
          b: "def",
          titre: "allégorie et parabole : communiquer des valeurs",
          t: "Quand la communication ne vise plus à faire comprendre des **significations** (ce qui est), mais à faire percevoir des **valeurs** (ce qui est à faire, ce qui est bon), on emploie, dit l'auteur, des **allégories** et des **paraboles**. Une *allégorie* dit une chose pour en faire entendre une autre (du grec *allos*, « autre », et *agoreuein*, « dire en public ») ; une *parabole* est un récit court qui sert de comparaison (du grec *parabolê*, « rapprochement »). Elles s'adressent à la volonté autant qu'à l'intelligence : elles invitent à agir.",
        },
        {
          b: "ex",
          titre: "les exemples du Coran",
          t: [
            "Le Coran dit lui-même sa pratique de l'exemple (*mathal*, pluriel *amthāl*) et la limite de qui le comprend :",
            "وَتِلْكَ ٱلْأَمْثَٰلُ نَضْرِبُهَا لِلنَّاسِ وَمَا يَعْقِلُهَآ إِلَّا ٱلْعَٰلِمُونَ (sourate al-ʿAnkabūt, 29:43)",
            "Traduction : « Ces exemples, Nous les proposons aux hommes ; mais seuls ceux qui savent les comprennent. »",
            "Le verbe « proposer » (littéralement « frapper », *ḍaraba*) est celui qu'emploient le Coran et la langue arabe pour « donner un exemple » (*ḍaraba mathalan*). Le verset lie l'exemple au savoir : il n'est pas un ornement, il demande une intelligence pour être lu.",
          ],
        },
        { b: "h", t: "La dimyonie" },
        {
          b: "def",
          titre: "dimyonie",
          t: [
            "La **dimyonie** (*dimyon*, *dimyonité*) vient de la racine hébraïque *d-m-h*, « ressembler », dont dérive *dimyon*, « ressemblance, imagination » ; la source la rattache à Isaïe. Les philosophes juifs du Moyen Âge nomment ainsi la **faculté d'apercevoir des messages prophétiques**. Chez Maïmonide (*Guide des égarés*, II, 36-38), la prophétie suppose la perfection de la faculté **imaginative**, qui met en images ce que l'intellect saisit ; c'est pourquoi les prophètes parlent en paraboles.",
            "La tradition islamique a un schéma voisin : al-Fārābī (*La cité vertueuse*) explique que le prophète reçoit de l'intellect agent des contenus que son imagination (*al-mutakhayyila*) traduit en images et en paroles accessibles à la communauté. La question de la preuve de la prophétie est traitée au chapitre « Témoignage, miracle et preuves de la prophétie en islam » (domaine « Théorie de la connaissance »).",
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie",
          t: "La parabole et l'exemple soulèvent, pour la théologie islamique, la question de la **lecture** : qu'est-ce qui, dans un verset, est à prendre à la lettre (*ẓāhir*) et qu'est-ce qui est image ? Le verset 29:43 dit que les exemples sont faits pour tous mais ne se comprennent que par le savoir. La discussion sur les noms et attributs divins prolonge cette question (voir « Sens, référence, vérité et signification », section « Noms divins et véracité de la parole divine »).",
        },
        { b: "h", t: "Dissémination et distributivité" },
        {
          b: "p",
          t: "Deux entrées de renvoi (« dissémination → distributivité ») encadrent un mot qu'on associe aujourd'hui à Derrida. Il faut les distinguer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dissémination chez l'auteur", t: "L'**écoulement des essences d'être** depuis l'Un dans le multiple, selon une image que l'auteur rapporte à Plotin : l'Un se répand dans la substance du monde. La **distributivité** est le pendant : la répartition, dans les parties, de ce qui appartient au tout (attributs, biens, énergies, pouvoirs). À l'origine, rien n'est réalisé et tout est potentialisé ; au terme, rien n'est plus à l'état de potentialité, **tout est distribué**." },
            { titre: "Dissémination chez Derrida", t: "Dans *La dissémination* (1972), le mot désigne la **dispersion irréductible du sens** : un texte n'a pas de signifié ultime auquel le ramener, et son sens se multiplie à chaque lecture. Le sens est donc **inverse** de celui de l'auteur, pour qui la dissémination part d'un Un. Voir « Le langage et le signe », section « Derrida : différance et trace »." },
            { titre: "Distributivité en logique", t: "Deux sens à ne pas confondre. La **loi distributive** ($∧$ se distribue sur $∨$) est une loi de la logique propositionnelle ; la **distribution des termes** est la propriété d'un terme de se rapporter à toute son extension dans une proposition catégorique. Voir « Tautologies, contradictions, contingences » et « Les propositions catégoriques »." },
          ],
        },
        { b: "h", t: "Performance" },
        {
          b: "def",
          titre: "performance",
          t: [
            "Pour l'auteur, la **performance** (et ses dérivés *performation*, *performé*, *performateur*) est l'activité qui **dépasse les acquis** : alors que l'activité *compétente* relève d'une aptitude acquise, la performance est la tentative d'atteindre ce qui n'est que possible, selon les occasions favorables. Techniquement, c'est le processus dynamique de transformation orienté vers un résultat. Elle s'établit entre l'incapacité d'un état d'imperfection originelle et la faculté parfaite des fins.",
            "Le glossaire ajoute que le mot est anglais et « servit d'abord aux parieurs sur les chevaux de course ». C'est inexact. *To perform* vient de l'ancien français *parfournir* (accomplir, mener à terme), par l'anglo-normand ; le nom *performance* (accomplissement) est attesté bien avant les courses. Le sens **sportif** (le résultat d'un cheval, puis d'un athlète) est un sens **dérivé** du XIXe siècle, non l'origine.",
          ],
        },
        {
          b: "piege",
          titre: "Performance, performatif",
          t: "Le **performatif** d'Austin (*How to Do Things with Words*, 1962) est un énoncé qui **accomplit** l'acte qu'il énonce : « je promets », « je vous déclare mari et femme ». Le mot vient du même verbe *to perform* ; la parenté de sens est réelle, mais la **performance** de l'auteur est un dépassement des acquis, non un acte de langage. Voir « Actes de langage, implicature et communication ».",
        },

        { b: "h", t: "Se comprendre : congruence, congruité, confluence" },
        {
          b: "def",
          titre: "congruence et congruité",
          t: [
            "L'auteur définit la **congruence** comme une situation d'**égalité** (pour les nombres et les grandeurs), d'**identité** (pour les sèmes et les significations) ou de **remplaçabilité sans incidence pour le résultat** (pour les valeurs d'action et les vertus). La **congruité** est la tendance vers l'exactitude ou le convenu, depuis des conditions voulues. Dans le champ de la communication, il parle de **congruence intersubjective** : l'accord des interlocuteurs sur ce qu'ils disent.",
            "Le mot a un sens exact en mathématiques. Deux entiers *a* et *b* sont **congrus modulo *n*** quand *n* divise leur différence (Gauss, *Disquisitiones arithmeticae*, 1801) : 17 et 2 sont congrus modulo 5, car 5 divise 15. En géométrie, deux figures sont **congruentes** si l'on peut les superposer. En algèbre, une **congruence** est une équivalence compatible avec les opérations : on peut remplacer un élément par un autre, de la même classe, sans changer le résultat.",
          ],
        },
        {
          b: "p",
          t: "C'est le troisième sens de l'auteur, la remplaçabilité sans incidence, qui est le plus riche. Il rejoint le principe de Leibniz : si deux choses sont identiques, on peut les substituer dans tout énoncé sans changer sa vérité (*salva veritate*).",
        },
        {
          b: "formule",
          f: "∀x ∀y (x = y → (F(x) ↔ F(y)))",
          l: "po",
          legende: "La loi de Leibniz : des choses identiques ont les mêmes propriétés. Voir « L'identité et le dénombrement ». Elle échoue dans les contextes obliques (« croit que… ») : voir « Sens, référence, vérité et signification », section « Frege : sens et dénotation ».",
        },
        {
          b: "rem",
          titre: "« Portion congrue »",
          t: "L'expression *portion congrue* (du latin *congruus*, « convenable ») désignait, dans l'ancien droit, la part **juste suffisante** due à un desservant. Le sens figuré (« être réduit à la portion congrue » : n'avoir que le strict minimum) s'est éloigné de *congru* au sens de « adapté, convenable ». C'est la fausse symétrie que note l'auteur sous *congruité* : la partie congrue n'est pas ce qui est congru.",
        },
        {
          b: "def",
          titre: "confluer",
          t: "Du latin *confluere*, « couler ensemble » : se dit de cours d'eau qui se rejoignent (une *confluence*). L'auteur l'emploie pour des événements : plusieurs choses qui **concourent vers un but**. L'idée est celle de la synergie vue plus haut, avec la contractualité. En logique et en informatique, on dit qu'un système de réécriture est **confluent** quand deux calculs qui divergent peuvent toujours se rejoindre (théorème de Church et Rosser, 1936, pour le λ-calcul).",
        },
        {
          b: "retenir",
          t: [
            "Communication : un échange informant, inséparable de la production de sens ; trois niveaux (référent, expression, représentation) et une compétence discursive.",
            "Discursif : par étapes ; intuitif : d'un seul coup. L'analogon est un signifié d'appui ; l'analogie compare des rapports ; l'allégorie et la parabole communiquent des valeurs.",
            "Dimyonie : faculté imaginative des messages prophétiques (Maïmonide ; al-Fārābī) ; Coran 29:43 : les exemples ne se comprennent que par le savoir.",
            "Dissémination : chez l'auteur, écoulement depuis l'Un ; chez Derrida, dispersion du sens. Performance n'est pas performatif ; le sens sportif est du XIXe siècle.",
            "Congruence : égalité, identité, remplaçabilité sans incidence ; en arithmétique, deux entiers sont congrus modulo *n* quand *n* divise leur différence.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "deixis",
      titre: "Déixis et individuation",
      blocs: [
        {
          b: "def",
          titre: "déixis (sens reçu)",
          t: [
            "La **déixis** (du grec *deixis*, « action de montrer ») est la propriété des expressions dont la **référence dépend de la situation d'énonciation** : *je*, *tu*, *ici*, *maintenant*, *ce*, *hier*, *demain*. On les appelle **déictiques** (ou **indexicaux**, ou **embrayeurs**, mot de Roman Jakobson qui traduit l'anglais *shifters*, 1957). Karl Bühler, dans sa *Théorie du langage* (1934), nomme **champ déictique** (*Zeigfeld*) le système de coordonnées dont l'origine (*origo*) est « je, ici, maintenant ». Charles Fillmore (*Lectures on Deixis*, 1971) en distingue cinq espèces : de **personne**, de **lieu**, de **temps**, de **discours** (« ce chapitre », « ce qui précède ») et **sociale** (le choix de *tu* ou de *vous*).",
          ],
        },
        {
          b: "p",
          t: "La théorie logique des indexicaux, avec Reichenbach, Russell et Kaplan (caractère et contenu), est exposée dans « Sens, référence, vérité et signification », section « Descriptions et indexicaux ». La formalisation du temps (le « maintenant » ajouté à la logique de Prior par Hans Kamp en 1971) se trouve dans la logique « Logiques temporelles » (voir « Le temps dans la langue »). Peirce range les déictiques parmi les **indices** (voir « Le langage et le signe ») ; Wittgenstein discute la définition ostensive, qui « montre du doigt » (voir « Signification et usage (Wittgenstein) »). On ne les répète pas.",
        },
        { b: "h", t: "Le sens propre de l'auteur" },
        {
          b: "def",
          titre: "déixique",
          t: "Pour l'auteur, la **déixique** délimite **l'étendue et la durée de toute individuation** : le fait d'occuper tel moment du temps, telle étendue d'un espace de relation. Chaque être a sa déixis, qui est son « ici et maintenant » propre. Il généralise ainsi le sens linguistique, de l'énonciation à l'existence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déixique", t: "Ce qui a une position dans le temps et dans l'espace : ce qui est **localisé**, individué, borné." },
            { titre: "Adéixique", t: "Le **statut privatif** de la déixique : ce qui n'a pas de lieu d'actualisation. Le préfixe *a-* est privatif." },
            { titre: "Indéixique", t: "L'**absence de lieu d'actualisation**, mais comme potentialité : ce qui pourrait recevoir une déixis. Le glossaire note que l'indéixique pose « la potentialité relationnelle, donc la possibilité d'actualisation »." },
            { titre: "Diénectique", t: "Du grec *diênekês*, « continu » (de *dia* et *enenkein*, « porter à travers »). Ce qui est **continu**, par opposition au discret. L'auteur l'applique au **continuum d'infinité et d'absoluité existentielle**, par opposition aux individuations relatives et discontinues qui s'étendent dans le temps et l'espace." },
          ],
        },
        {
          b: "p",
          t: "La thèse qui s'y attache est que le monde « a un commencement dans le temps et une limite dans l'espace », et que ce qui en est la source n'en a aucun : il existe hors de toute instance spatio-temporelle, « ubiquitairement, de toute éternité, dans l'infinité ». C'est une thèse **métaphysique**, qui n'a rien de linguistique. Elle fait écho à l'opposition, en théologie islamique, entre le **ḥudūth** (le fait d'être advenu) du monde et le **qidam** (l'antériorité sans commencement) du Nécessaire : voir « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature »). On retient du vocabulaire seulement qu'**être localisé** et **être borné** vont ensemble pour l'auteur.",
        },
        {
          b: "def",
          titre: "antitypie",
          t: "L'**antitypie** (du grec *antitupia*, « résistance, impénétrabilité ») est, dans le glossaire, la loi selon laquelle des choses singulièrement manifestées, même de même nature, **ne peuvent pas partager la même déixis** : deux corps ne peuvent pas occuper en même temps le même lieu. Les stoïciens et les épicuriens parlaient déjà de l'*antitupia* de la matière. L'auteur précise que des entités spirituelles pourraient avoir une même déixis sans cesser d'être individuelles.",
        },
        {
          b: "rem",
          titre: "Deux généralisations de la déixis",
          t: "Chez les linguistes, la déixis dépend du **locuteur** : elle varie avec celui qui parle. Chez l'auteur, elle dépend de l'**être individué** : elle est constitutive de son existence. Dans le premier cas, on parle de la phrase ; dans le second, de la chose. Le passage de l'un à l'autre est une métaphore, et non une inférence.",
        },
        { b: "h", t: "Topique" },
        {
          b: "def",
          titre: "topique",
          t: [
            "Du grec *topos*, « lieu » : ce qui **concerne le lieu**, se rapporte à un endroit ou à une situation. En médecine, un médicament à **usage topique** s'applique localement (crème, collyre), par opposition à l'usage interne. L'auteur y voit ce qui se rapporte à « cela dont on parle », ici et maintenant, **en raison de la déixis individuelle présente** : le topique est la face locale de la déixis.",
            "Le mot a d'autres emplois. Chez Aristote, les *Topiques* traitent des **lieux** (*topoi*) de l'argumentation, schémas généraux où l'on puise des arguments (voir « Les lieux des Topiques » de la logique « Syllogistique »). Chez Freud, la **topique** est le modèle qui répartit l'appareil psychique en lieux : première topique (conscient, préconscient, inconscient), puis seconde (ça, moi, surmoi). Ne confonds pas *topique* avec **topologique** : la topologie est la branche des mathématiques qui étudie les propriétés préservées par déformation continue.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Déixis : la dépendance de la référence à la situation d'énonciation (Bühler : origo « je, ici, maintenant » ; Fillmore : cinq espèces). Déictique, indexical et embrayeur sont des quasi-synonymes.",
            "L'auteur généralise : la déixique est l'étendue et la durée de toute individuation ; adéixique et indéixique en sont les privations ; diénectique veut dire continu.",
            "Antitypie : deux choses de même nature ne partagent pas la même déixis. Topique : relatif au lieu (médecine, Aristote, Freud) ; à ne pas confondre avec topologique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "unites",
      titre: "Unités du sens (sème, sémème, morphème)",
      blocs: [
        {
          b: "p",
          t: "Quand on dit qu'un mot « a un sens », on parle d'un tout. La linguistique cherche à le **décomposer** : de quelles unités plus petites est-il fait ? Il y a deux directions. On peut découper le **signifiant** (les sons, les formes) ou le **signifié** (le sens). Le vocabulaire de l'auteur mêle les deux ; on les sépare ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phonème", t: "La plus petite unité **distinctive** du signifiant, **sans sens propre** : /ʃ/ et /a/ dans *chat*. Changer de phonème change de mot (*chat*, *cas*) : c'est la « seconde articulation » du langage (voir « Le langage et le signe »)." },
            { titre: "Morphème", t: "La plus petite unité **à la fois de forme et de sens** : *chat*, *-s* du pluriel, *dé-* de *défaire*." },
            { titre: "Lexème", t: "L'unité du **lexique** : le mot comme entrée de dictionnaire. *Chante*, *chantons*, *chanteur* se rapportent à des lexèmes liés : *chanter*, *chanteur*." },
            { titre: "Sème", t: "Un **trait de sens** : /humain/, /féminin/. C'est une unité du signifié, et non du mot." },
            { titre: "Sémème", t: "L'ensemble des sèmes d'un mot, c'est-à-dire son sens décomposé." },
          ],
        },
        { b: "h", t: "Le sème et le sémème" },
        {
          b: "def",
          titre: "sème et sémème",
          t: [
            "Un **sème** est l'**unité minimale de signification**, un trait pertinent du signifié. Le terme est introduit par Bernard Pottier (« Vers une sémantique moderne », *Travaux de linguistique et de littérature*, 1964) et repris par Algirdas Julien Greimas (*Sémantique structurale*, 1966). Le **sémème** est l'ensemble des sèmes d'un lexème.",
            "L'auteur ajoute une précision importante : le sème n'est pas un **atome autonome** (comme le morphème), mais un trait dont **l'être se pose uniquement par relation différentielle**, dans le champ ouvert du signifiable. C'est l'idée de la valeur saussurienne appliquée au sens : /femelle/ ne vaut que parce qu'il y a /mâle/.",
          ],
        },
        {
          b: "ex",
          titre: "« jument » et « femme »",
          t: "« Jument » se décompose en /cheval/ + /femelle/ (et /adulte/). « Femme » : /humain/ + /féminin/ + /adulte/. Ce qui distingue *jument* de *cheval* au sens générique, c'est la présence du trait /femelle/ ; ce qui distingue *jument* de *vache*, c'est /cheval/ contre /bovin/. On passe ainsi d'un mot à un petit système d'oppositions.",
        },
        {
          b: "p",
          t: "L'exemple classique est celui de Pottier : le champ des **sièges**. Cinq sièges, cinq traits : *pour s'asseoir* ($S$), *sur pied* ($P$), *pour une seule personne* ($U$), *avec dossier* ($D$), *avec bras* ($B$). La chaise a les quatre premiers et non le dernier ; le fauteuil les a tous ; le tabouret n'a ni dossier ni bras ; le canapé a dossier et bras mais pas pour une seule personne ; le pouf n'a ni pied, ni dossier, ni bras.",
        },
        {
          b: "structure",
          structure: SIEGES,
          titre: "Cinq sièges et cinq sèmes",
          legende: "Chaque prédicat est un sème ; l'ensemble de ceux qu'un siège vérifie est son sémème. $a$ est la chaise, $b$ le fauteuil, $c$ le tabouret, $d$ le canapé, $e$ le pouf.",
        },
        {
          b: "evaluateur-po",
          structure: SIEGES,
          formules: [
            "∀x S(x)",
            "∃x(D(x) ∧ ¬B(x))",
            "∀x(B(x) → D(x))",
            "∀x(D(x) → B(x))",
            "∀x((U(x) ∧ D(x) ∧ ¬B(x)) → x = a)",
            "∃x(P(x) ∧ ¬U(x) ∧ B(x))",
          ],
          legende: "Touche chaque formule. La deuxième dit qu'un siège a un dossier sans bras (la chaise) ; la cinquième dit que la chaise est la seule à réunir ces traits : le sémème suffit à la désigner. La quatrième échoue à cause de la chaise.",
        },
        {
          b: "rem",
          titre: "Un trait partagé par tous : l'archilexème",
          t: "Le premier sème ($S$, « pour s'asseoir ») est vrai de tous les sièges : c'est le trait qui définit la **classe** (le mot *siège*, que Pottier appelle l'**archilexème**). Les autres sont les traits qui **différencient** les membres. Une analyse sémique, c'est donc chercher ce qui est commun (la classe) et ce qui sépare (les différences), exactement comme la définition par le genre et la différence (voir les chapitres « La définition » et « Les cinq universaux » de la logique « La logique arabe classique (manṭiq) »).",
        },

        { b: "h", t: "Taxème, sémie, phème" },
        {
          b: "cartes",
          items: [
            { titre: "Taxème", t: "Pour l'auteur, la **classe paradigmatique minimale** formée de sémèmes : ici, l'ensemble {chaise, fauteuil, tabouret, canapé, pouf}, des mots qui peuvent se substituer l'un à l'autre dans une même position. Chez Leonard Bloomfield (*Language*, 1933), *taxème* a un autre sens, celui d'un trait d'**arrangement** grammatical (ordre des mots, intonation, choix d'une forme) : c'est un faux ami." },
            { titre: "Sémie", t: "Un **système de signifiés opposés** : *droite* / *gauche* ; *feu rouge* / *feu vert*. Chaque terme n'existe que par l'autre, et le système fonctionne comme un code (voir « Le langage et le signe », section « Sémiologie et sémiotique »)." },
            { titre: "Phème", t: "Dans le glossaire, l'**unité minimale du signifiant**, correspondant au sème pour le signifié, à la strate de signifiance considérée. Le terme est propre à l'auteur ; en linguistique reçue, l'unité distinctive du signifiant est le **phonème**. Le suffixe *-ème* vient d'ailleurs de *phonème* (grec *phônêma*, « son »), et a servi à former *morphème*, *lexème*, *sémème*, *graphème*." },
          ],
        },
        { b: "h", t: "Sémanalyse et sémasynthèse" },
        {
          b: "def",
          titre: "sémanalyse et sémasynthèse",
          t: [
            "La **sémanalyse** est l'opération intellectuelle qui **décompose** les signifiants en significations mieux caractérisées. Son but est de faire apparaître les rapports sémantiques entre des termes qu'on tenait pour semblables, voire synonymes, faute de les discriminer : c'est une **activité discriminatoire de sens**. Comparer *chaise* et *fauteuil* par les sèmes, c'est de la sémanalyse.",
            "La **sémasynthèse** la complète : c'est la **synthèse subsomptive** de signifiés nouveaux à partir de la sémanalyse de cas particuliers. Le sens nouveau est celui qui **subsume**, c'est-à-dire qui range sous lui, ce qu'on avait séparé. Dégager le concept de *siège* en prenant ce qui est commun à la chaise, au fauteuil, au tabouret, au canapé et au pouf, c'est de la sémasynthèse.",
          ],
        },
        {
          b: "p",
          t: "Les deux mots sont de l'auteur. La première correspond à ce que fait toute analyse conceptuelle ; la seconde, à ce que fait l'abstraction. On retrouve la méthode dialectique de séparation et de recomposition vue dans la section « Thèse, antithèse et antéthèse » (la contractualité).",
        },
        { b: "h", t: "Subjection : les relations entre significations" },
        {
          b: "def",
          titre: "subjection",
          t: [
            "La **subjection** (du latin *subiectio*, « action de mettre dessous ») est, chez l'auteur, l'**état de dépendance attributive ou prédicamentale entre sujets capables d'attribution**. Elle suppose une **interrelation des significations** : on ne se contente pas d'appliquer des signifiés à des objets, on considère le rapport des significations **entre elles**. L'auteur distingue des relations **verticales** (hiérarchisables) et des relations **réticulaires** ou **horizontales** (en réseau). Il rapproche l'ensemble d'une attraction : des « gravités suggestives », aux caractères positifs d'allégeance et de fidélité, ou négatifs de subordination (le « prédicat de vassalité »).",
            "Le mot ne doit pas être confondu avec la **subjectivité** ni avec la **subjectivation**, la manière dont un individu se constitue comme sujet, notion que Michel Foucault a rendue célèbre ; le terme voisin *subjectivé* désigne ce qui est mis en rapport avec un sujet.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Relations verticales : la hiérarchie", t: "Le **genre** et l'**espèce** : un fauteuil est un siège, un siège est un meuble. La linguistique dit **hyperonymie** (du plus général : *siège*) et **hyponymie** (du plus particulier : *fauteuil*). La relation est **transitive** : ce qui est vrai de l'espèce l'est du genre. La logique la connaît sous le nom de **subsomption** (voir « Les cinq universaux » du manṭiq). La relation de la **partie au tout** (le dossier et la chaise) est aussi verticale, mais d'une autre sorte (voir la logique « Méréologie », « La relation de partie »)." },
            { titre: "Relations horizontales : le réseau", t: "La **synonymie** (deux mots de sens voisin : on dit rarement qu'elle est parfaite), l'**antonymie** (voir « Thèse, antithèse et antéthèse »), la **co-hyponymie** (la chaise et le tabouret sont des « sœurs », sous le même genre). Ces relations forment des **champs lexicaux** : on ne comprend un mot que par ses voisins, ce qui est l'idée de la valeur chez Saussure." },
            { titre: "La subjection de l'auteur", t: "Elle ajoute à ces relations logiques une **valeur** : la dépendance est vécue comme fidélité ou comme asservissement. C'est une extension de l'auteur, que la linguistique ne reprend pas." },
          ],
        },
        {
          b: "formule",
          f: "∀x(F(x) → S(x))",
          l: "po",
          legende: "La relation verticale en formule : tout fauteuil ($F$) est un siège ($S$). Si l'on ajoute que tout siège est un meuble, on obtient par transitivité que tout fauteuil est un meuble.",
        },
        {
          b: "piege",
          titre: "Un sémème n'est pas une définition",
          t: "Le sémème d'un mot est la liste des traits qu'on lui reconnaît dans une description linguistique ; ce n'est pas une définition par conditions nécessaires et suffisantes. Plusieurs traits sont **prototypiques** (un oiseau vole, mais l'autruche n'est pas moins un oiseau). Les cas limites montrent que l'analyse sémique est un modèle, utile et approximatif. Voir « Les pièges de la définition » dans « Définir, nommer, employer les mots ».",
        },

        { b: "h", t: "Morphème : l'unité minimale de forme et de sens" },
        {
          b: "def",
          titre: "morphème",
          t: [
            "Un **morphème** est la **plus petite unité significative** d'une langue : une forme qui ne se laisse pas décomposer en formes plus petites qui aient elles-mêmes un sens. Le mot est formé par Jan Baudouin de Courtenay (années 1880), sur le modèle de *phonème*, et fixé par Leonard Bloomfield (*Language*, 1933). Il vient du grec *morphê*, « forme », et du suffixe *-ème*.",
            "Exemples : dans *chanteurs*, trois morphèmes : *chant-* (la racine), *-eur* (celui qui fait, suffixe de dérivation), *-s* (pluriel). Dans *défaire* : *dé-* (le contraire) et *faire*. André Martinet (*Éléments de linguistique générale*, 1960) emploie plutôt **monème** pour l'unité significative minimale, et réserve **morphème** aux monèmes grammaticaux (*-s*, *de*, *dé-*) par opposition aux **lexèmes**, monèmes lexicaux (*chant-*, *faire*). Il y a donc deux usages à connaître.",
          ],
        },
        {
          b: "rem",
          titre: "Étymologie : une correction",
          t: "La source dérive « morphème » d'un mot « phème » qui signifierait « voix ». C'est une erreur. Le premier élément est *morphê*, « forme » ; le second est le suffixe *-ème*, tiré de *phonème* (grec *phônêma*, « son »). Il n'y a pas de « phème » en grec qui signifie voix et dont *morphème* serait le composé.",
        },
        {
          b: "p",
          t: "Le glossaire inscrit le morphème dans une chaîne : **virtuème → potentème → noème → lexème → sème**. Les deux premiers termes sont des néologismes de l'auteur, que la source ne définit pas ; **noème** est repris à Husserl (le contenu visé par l'acte de penser : voir « Intentionnalité, croyance et contenu mental ») ; **lexème** et **sème** sont des termes de la linguistique. La chaîne n'est donc pas une chaîne de la discipline : elle va, selon l'auteur, du virtuel au potentiel, puis au contenu pensé, au mot, au trait, c'est-à-dire de ce qui n'est pas encore sens à ce qui en est l'unité minimale. Le morphème est lui-même l'« unité minimale du donné à signifier » de cet enchaînement « phanicitaire » : il est ce que l'enchaînement donne à signifier avant qu'on en distingue les traits.",
        },
        {
          b: "retenir",
          t: [
            "Phonème (distinctif, sans sens), morphème (forme et sens minimaux), lexème (entrée du lexique), sème (trait de sens), sémème (ensemble de sèmes).",
            "Le sème se définit par opposition (/femelle/ contre /mâle/) ; on l'établit en comparant des termes voisins (chaise, fauteuil, tabouret, canapé, pouf).",
            "Chez l'auteur : taxème (classe paradigmatique minimale), sémie (système de signifiés opposés), phème (unité du signifiant) ; sémanalyse décompose, sémasynthèse recompose en subsumant.",
            "Subjection : dépendance entre significations, par relations verticales (genre et espèce : hyperonymie, hyponymie, transitive) et horizontales (synonymie, antonymie, réseau lexical).",
            "Morphème vient de *morphê* + *-ème* ; Martinet réserve ce mot aux monèmes grammaticaux et dit lexèmes les lexicaux.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "multi-ordinalite",
      titre: "Multi-ordinalité",
      blocs: [
        {
          b: "p",
          t: "La **multi-ordinalité** est le concept le plus ambitieux du glossaire, et celui qu'il faut lire avec le plus de prudence. Il part d'une idée juste (on peut parler **à plusieurs niveaux**), la traduit en algèbre, et en tire une « loi ». On expose l'idée, puis la construction, puis l'on examine ce qu'elle vaut.",
        },
        { b: "h", t: "L'idée : prendre pour objet un niveau de réflexion" },
        {
          b: "def",
          titre: "multi-ordinalité",
          t: "Pour l'auteur, la **multi-ordinalité** est le principe par lequel on peut prendre pour objet **différents niveaux concentriques de réalité**, depuis des référentiels tour à tour *introceptifs* (tournés vers l'intérieur) et *extraceptifs* (tournés vers l'extérieur). Le savant prend pour objet la manifestation du monde ; l'épistémologue prend pour objet **le penseur qui prend pour objet le monde** ; la conscience de soi est la **conscience de la conscience du monde**. Chaque niveau a son objet, qui est le niveau précédent.",
        },
        {
          b: "p",
          t: "L'idée est ancienne et exacte. Les logiciens la formalisent par la hiérarchie du **langage-objet** et du **métalangage** : un énoncé sur les nombres est d'un niveau, un énoncé sur cet énoncé est du niveau suivant (voir « Langage et métalangage » de la logique « Métathéorie », et « Tarski et la hiérarchie des langages » de la logique « Paradoxes et vérité »). Elle réapparaît dans la théorie des types de Russell et dans les logiques d'ordre supérieur (voir la logique « Second ordre et ordre supérieur »). L'auteur la rapporte à des mots qui jouent à plusieurs étages : *conscience*, comme conscience d'un objet et comme conscience de cette conscience (voir « Définir, nommer, employer les mots », section « Vocabulaires spécialisés et néologisme »).",
        },
        { b: "h", t: "La construction : une algèbre des sèmes" },
        {
          b: "p",
          t: "L'auteur pose ensuite que ces niveaux obéissent à une **loi de commutativité entre termes thétiques et antithétiques**, qu'il exprime avec les signes de l'algèbre. On peut reconstruire son raisonnement en cinq pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Soit *s* le signifié « apprendre ». « Apprendre » est une progression positive : on le note [+s].",
            "« Apprendre à apprendre » est « apprendre » appliqué à « apprendre » : on le note [+s²].",
            "« Désapprendre » est une progression négative : [−s].",
            "« Apprendre à désapprendre » et « désapprendre à apprendre » sont de même [−s²].",
            "Donc l'antithèse de l'antithèse retrouve la thèse (le produit de deux négatifs est positif) : [−s]·[−s] = [+s²].",
          ],
        },
        {
          b: "def",
          titre: "les exemples numériques de l'auteur",
          t: [
            "**x² − 4 = 0** a pour solutions +2 et −2 : deux racines de signes opposés et de même grandeur. L'auteur y voit l'image de **qualifications** de même grandeur de sens et de directions opposées.",
            "**x² + 1 = 0** n'a aucune solution réelle (un carré réel est positif, donc x² + 1 vaut toujours au moins 1), mais deux solutions **complexes**, +i et −i, où i² = −1. L'auteur y voit l'image d'un sens dont la « racine » existe sans être représentable.",
          ],
        },
        {
          b: "histoire",
          titre: "Les nombres complexes",
          t: "La racine carrée d'un nombre négatif apparaît chez Gerolamo Cardano (*Ars magna*, 1545) comme un artifice de calcul, dont Rafael Bombelli (*L'Algebra*, 1572) donne les règles. Leonhard Euler fixe la notation *i* (1777, publiée en 1794). La représentation géométrique par le plan est due à Caspar Wessel (1797) et à Jean-Robert Argand (1806) ; Gauss (1831) l'impose en la justifiant et donne son nom aux nombres complexes. L'auteur invoque aussi Leibniz (le zéro entre l'indéfiniment grand et le petit) et Euler (le principe des signes) ; il n'en tire aucun argument qui vaille pour le sens.",
        },
        { b: "h", t: "Examen critique" },
        {
          b: "p",
          t: "Il faut séparer l'idée, qui est juste, de la construction, qui est une **analogie**. Quatre objections établissent qu'elle ne démontre rien.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le nom de la loi est faux.** La commutativité dit que $a$ fois $b$ égale $b$ fois $a$. Ce que l'auteur utilise est la **règle des signes** : le produit de deux négatifs est positif. Ce sont deux propriétés distinctes.",
            "**Le produit de deux sens n'est pas défini.** En arithmétique, on démontre que (−1)(−1) = 1 à partir des axiomes d'un anneau (distributivité, élément neutre, opposé). Rien de tel n'est donné pour des significations : que serait le produit de « apprendre » et de « désapprendre » ? L'auteur ne le dit pas, et ce que « multiplier deux signifiés » veut dire n'est pas déterminé.",
            "**« Apprendre à apprendre » n'est pas un carré.** C'est la **composition** d'une opération avec elle-même, comme on applique deux fois une fonction. Et « désapprendre » n'est pas l'opposé algébrique d'« apprendre » : on peut apprendre sans désapprendre, et désapprendre n'efface pas ce qu'on a appris à l'identique.",
            "**L'antithèse de l'antithèse n'est pas toujours la thèse.** Si l'antithèse est un **contraire** et non un contradictoire, le retour échoue : « pas malheureux » n'est pas « heureux », « pas impossible » (une litote) est moins que « possible ». Le mouvement de « retour » n'a de loi qu'avec la négation contradictoire.",
          ],
        },
        {
          b: "p",
          t: "On rapproche volontiers cette « négation de la négation » de la **double négation** de la logique, et de Hegel (voir la section « Thèse, antithèse et antéthèse » plus haut). Voici le point exact.",
        },
        {
          b: "cartes",
          items: [
            { titre: "En logique classique", t: "*¬¬p* équivaut à *p* : nier deux fois, c'est affirmer. C'est la loi de la double négation (voir le chapitre « Tautologies, contradictions, contingences » de la logique « Logique propositionnelle »)." },
            { titre: "En logique intuitionniste", t: "On a bien *p* qui entraîne *¬¬p*, mais **non l'inverse** : savoir qu'il est absurde que *p* soit absurde n'est pas avoir une preuve de *p*. Voir « Prouver, c'est construire » et « Traductions et propriétés » de la logique « Logique intuitionniste »." },
            { titre: "En langue naturelle", t: "La double négation est souvent une **atténuation** (litote), non un retour. C'est l'objection n° 4 : la règle des signes ne s'applique qu'aux négations qui sont des contradictoires." },
          ],
        },
        {
          b: "rem",
          titre: "Ce qu'on peut garder",
          t: "Deux idées demeurent. D'abord, **les niveaux de discours** existent, et les confondre produit des paradoxes (le Menteur : voir « Le Menteur et ses variantes »). Ensuite, **le langage a des opérations qui se répètent** (nier, apprendre, croire, savoir que l'on sait), et la logique les étudie : l'itération du savoir dans la logique épistémique (« je sais que je sais ») est un cas de ce que l'auteur appelle une progression au second degré (voir la logique « Logique épistémique »). L'algèbre des signes n'est pas nécessaire pour y arriver.",
        },
        {
          b: "retenir",
          t: [
            "Multi-ordinalité : prendre pour objet un niveau de réflexion (la science, l'épistémologie, la conscience de la conscience) ; la logique la formalise par langage-objet et métalangage.",
            "L'auteur la traduit en algèbre : [+s], [+s²], [−s], [−s²], avec une « loi de commutativité » qui est en fait la règle des signes. C'est une analogie, non une preuve.",
            "Quatre objections : mauvais nom, produit non défini, composition et non carré, antithèse de l'antithèse qui n'est pas la thèse quand on nie par contraire.",
            "La double négation équivaut à l'affirmation en logique classique, mais pas en logique intuitionniste ; en langue naturelle, elle atténue.",
            "x² − 4 = 0 : deux solutions de signes opposés ; x² + 1 = 0 : deux solutions complexes ±i, introduites au XVIe siècle (Cardan, Bombelli) et justifiées au début du XIXe.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "references",
      titre: "Références",
      blocs: [
        {
          b: "p",
          t: "Le glossaire s'appuie sur un petit nombre d'ouvrages qu'il cite à la fin. Les voici, avec ce que chacun apporte au vocabulaire du chapitre. Les titres dont la source donne une forme inexacte sont corrigés.",
        },
        { b: "h", t: "Ouvrages de sémantique et de logique" },
        {
          b: "cartes",
          items: [
            { titre: "Rudolf Carnap, Introduction à la sémantique (1942)", t: "*Introduction to Semantics*. Carnap y reprend la division de Morris (syntaxe, sémantique, pragmatique) et y construit des **systèmes sémantiques** : règles de désignation et règles de vérité, dans la ligne de Tarski. L'ouvrage s'inscrit dans l'empirisme logique (voir « Sens, référence, vérité et signification », section « Positivisme logique et critique de la métaphysique »)." },
            { titre: "André Lalande, Vocabulaire technique et critique de la philosophie", t: "Dictionnaire de référence des termes philosophiques en français. Il a paru d'abord en fascicules, dans le *Bulletin de la Société française de philosophie* (de 1902 à 1923), puis en volumes en 1926, et a été souvent réédité. C'est le modèle du **lexique analytique** (voir « Définir, nommer, employer les mots »)." },
            { titre: "François Recanati, Les énoncés performatifs (1981)", t: "Étude de la théorie des actes de langage à partir d'Austin (*How to Do Things with Words*, 1962, traduit sous le titre *Quand dire, c'est faire*) et de Searle (*Speech Acts*, 1969). Utile pour la section sur la performance : voir « Actes de langage, implicature et communication »." },
            { titre: "Umberto Eco, Kant et l'ornithorynque (1997)", t: "Le problème est de savoir comment on nomme un objet inconnu : comment les Européens ont-ils parlé de l'ornithorynque, premier animal de ce genre qu'ils voyaient ? Eco y défend un **réalisme minimal** : l'être pose des limites à l'interprétation, que les catégories n'épuisent pas." },
          ],
        },
        { b: "h", t: "Auteurs de la philosophie, de la mystique et de la systémique" },
        {
          b: "cartes",
          items: [
            { titre: "Platon : Cratyle, Théétète", t: "Le *Cratyle* traite de la justesse des noms, par nature ou par convention (voir « Le langage et le signe »). Le *Théétète* cherche trois définitions de la connaissance : la sensation (ce qui mène à réfuter Protagoras), l'opinion vraie, l'opinion vraie accompagnée d'une explication (*logos*) ; il n'aboutit pas (voir « Savoir, croyance, vérité : définir la connaissance »). Le « rêve de Socrate » (201d-202c) y soutient que les éléments premiers ne peuvent être que nommés, non décrits, alors que les composés se définissent par leurs éléments : c'est le problème de l'analyse en sèmes, que reprend Wittgenstein (*Recherches philosophiques*, § 46)." },
            { titre: "Ludwig Wittgenstein : Tractatus, De la certitude, Remarques philosophiques", t: "Le *Tractatus logico-philosophicus* (1921) décrit le monde comme la totalité des faits (voir « Ce qui rend vrai »). *De la certitude* (rédigé en 1949-1951, publié en 1969) parle de **propositions charnières**, soustraites au doute parce que nos questions tournent sur elles comme sur des gonds. Les *Remarques philosophiques* (écrites en 1929-1930, publiées en 1964) datent de la période où il revient à la philosophie, encore proche du vérificationnisme." },
            { titre: "Stéphane Lupasco (1900-1988)", t: "Philosophe d'origine roumaine, auteur d'une **logique dynamique du contradictoire** : le réel serait fait de tendances antagonistes (actualisation et potentialisation) dont aucune ne l'emporte tout à fait ; entre elles, un **tiers inclus**. Titres corrigés : *L'énergie et la matière vivante* et *L'énergie et la matière psychique* (la source écrit « de » au lieu de « et »). Sa « logique dynamique » n'a rien à voir avec la logique dynamique des programmes de ce site ; pour les contradictions admises sans tout détruire, voir la logique « Logiques paraconsistantes »." },
            { titre: "Maître Eckhart (vers 1260-1328)", t: "Dominicain, auteur de sermons et de traités allemands et latins : la **naissance de Dieu dans l'âme**, le « fond de l'âme », la Déité au-delà de Dieu. Il illustre la voie de la **négation** dans la théologie : on dit de Dieu ce qu'il n'est pas (voir, plus haut, la section « Assertion, affirmation, jugement »)." },
            { titre: "Mircea Eliade, Le sacré et le profane", t: "Paru en allemand en 1957, en français en 1965. Eliade y appelle **hiérophanie** la manifestation du sacré dans un objet profane (une pierre, un arbre). Le mot rappelle la **phanicité** de l'auteur (le fait d'apparaître), dont il est un cas." },
            { titre: "Walter Elsasser ; Daniel Durand, La systémique (1979) ; Dominique Dubarle, Dieu avec l'être (1986)", t: "Elsasser (1904-1991), physicien théoricien, a défendu l'irréductibilité de l'organisme aux lois physiques seules (*Atom and Organism*, 1966). Durand a écrit l'introduction française à l'approche systémique. Dubarle (1910-1987), dominicain, a lié ontologie et théologie, de Parménide à Thomas d'Aquin. Ces références soutiennent les entrées de systèmes et d'être du glossaire plus que son vocabulaire du sens." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que les références disent du glossaire",
          t: "L'auteur vient de plusieurs traditions : la logique (Carnap, Wittgenstein), la philosophie antique (Platon), la mystique (Eckhart, Eliade), la systémique (Durand, Elsasser) et la théologie (Dubarle). Le glossaire en tire un **vocabulaire composite**, dans lequel les mots du sens (sème, sémème, sémiosis) coexistent avec ceux de la métaphysique (phanicité, déixique). On y gagne une cohérence d'ensemble, au prix de la précision de chaque terme : c'est pourquoi on a séparé ici, entrée par entrée, ce qui est reçu de ce qui est propre à l'auteur.",
        },
        {
          b: "retenir",
          t: [
            "Carnap (1942) : syntaxe, sémantique, pragmatique, systèmes sémantiques. Lalande : lexique analytique, fascicules de 1902 à 1923, volumes de 1926. Recanati (1981) : théorie des actes de langage.",
            "Platon : Cratyle (justesse des noms), Théétète (trois définitions du savoir, rêve de Socrate sur les éléments). Wittgenstein : Tractatus (1921), De la certitude (1969, propositions charnières), Remarques philosophiques (1964).",
            "Lupasco : titres corrigés (« et », non « de »), logique du tiers inclus. Eliade : hiérophanie ; Eco : réalisme minimal.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "v01",
      niveau: 1,
      notions: ["statut"],
      type: "vraifaux",
      affirmation: "Tous les mots du glossaire d'Alphonse sont des termes reçus de la philosophie ou de la linguistique.",
      juste: false,
      pourquoi: "Beaucoup sont des néologismes de l'auteur (aphanisémie, ambothétie, antéthèse, idéogone, sémasynthèse, théorétie…), qui ne figurent pas dans les manuels. D'autres sont des mots reçus employés dans un sens propre (dénotation, contractualité).",
    },
    {
      id: "v02",
      niveau: 1,
      notions: ["semiotique"],
      type: "qcm",
      question: "Qui divise, en 1938, la sémiotique en syntaxe, sémantique et pragmatique ?",
      options: [
        o("Charles W. Morris (*Foundations of the Theory of Signs*).", "C'est lui qui propose la trichotomie ; Carnap la reprend en 1942.", true),
        o("Ferdinand de Saussure.", "Saussure n'emploie pas cette division : il parle de sémiologie, science des signes dans la vie sociale (1916)."),
        o("Gottlob Frege.", "Frege distingue sens et dénotation (1892), non la trichotomie sémiotique."),
        o("Michel Bréal.", "Bréal a forgé le mot « sémantique » (*Essai de sémantique*, 1897), sans cette division."),
      ],
    },
    {
      id: "v03",
      niveau: 1,
      notions: ["symbole"],
      type: "qcm",
      question: "Quel est le sens originel du mot grec *symbolon* ?",
      options: [
        o("Un objet coupé en deux, dont les moitiés rapprochées servent de signe de reconnaissance.", "C'est le tessère d'hospitalité : on reconnaît l'allié quand les deux morceaux s'ajustent.", true),
        o("Une image qui ressemble à la chose.", "C'est le sens de l'icône chez Peirce, non l'origine du *symbolon*."),
        o("Un signe naturel qui accompagne la chose, comme la fumée le feu.", "C'est l'indice, non le symbole."),
        o("Une lettre de l'alphabet.", "Ce serait un *gramma* ; le symbole n'est pas une lettre."),
      ],
    },
    {
      id: "v04",
      niveau: 1,
      notions: ["denotation"],
      type: "vraifaux",
      affirmation: "L'extension du concept « animal » est plus large que celle du concept « cheval ».",
      juste: true,
      pourquoi: "L'extension est l'ensemble des objets auxquels le concept s'applique : tout cheval est un animal, mais non l'inverse. Plus un concept est général, plus son extension est grande et moins sa compréhension (ses traits) est riche.",
    },
    {
      id: "v05",
      niveau: 1,
      notions: ["phanicite"],
      type: "nombre",
      question: "Combien de domaines sémantiques l'auteur distingue-t-il ?",
      reponse: 5,
      pourquoi: "Cinq : ambosémantique, endosémantique, mésosémantique, ectosémantique et asémantique.",
    },
    {
      id: "v06",
      niveau: 1,
      notions: ["ambothese"],
      type: "qcm",
      question: "Laquelle de ces descriptions définit une ambothèse (ambothétie) ?",
      options: [
        o("Un seul sens qui réunit une thèse et son antithèse, comme « ambisexué ».", "C'est la définition de l'auteur : un sens englobant les deux opposés, qu'il ne faut pas confondre avec l'ambiguïté.", true),
        o("Un mot qui a deux sens entre lesquels il faut choisir.", "C'est l'ambiguïté : le locuteur doit départager, alors que l'ambothèse n'exige aucun choix."),
        o("Un sens voisin synonymique d'une thèse.", "C'est la parathétie."),
        o("L'état antérieur à toute discrimination, ni thèse ni antithèse.", "C'est l'antéthèse."),
      ],
    },
    {
      id: "v07",
      niveau: 1,
      notions: ["oppositions"],
      type: "nombre",
      question: "Selon Aristote (*Catégories*, 10), de combien de manières des termes peuvent-ils être opposés ?",
      reponse: 4,
      pourquoi: "Quatre : relatifs, contraires, privation et possession, affirmation et négation.",
    },
    {
      id: "v08",
      niveau: 1,
      notions: ["assertion"],
      type: "vraifaux",
      affirmation: "Dans l'*Idéographie* de Frege, le trait du jugement placé devant un contenu marque que ce contenu est asserté ; le contenu seul est seulement considéré.",
      juste: true,
      pourquoi: "Frege sépare le contenu (qu'on peut juger) de l'acte de le juger vrai. Le signe $⊢$ signale l'assertion ; sans lui, le contenu n'est que présenté.",
    },
    {
      id: "v09",
      niveau: 1,
      notions: ["semes"],
      type: "qcm",
      question: "Quelle décomposition en sèmes est la plus juste pour « jument » ?",
      options: [
        o("/cheval/ + /femelle/ (+ /adulte/).", "Un sémème est l'ensemble des sèmes ; ici, l'espèce et le sexe, plus l'âge.", true),
        o("/cheval/ + /mâle/.", "C'est l'étalon ou le hongre, non la jument."),
        o("/femelle/ seul.", "Ce trait ne distingue pas la jument de la vache : il manque /cheval/."),
        o("/animal/ + /jument/.", "Un sème est un trait plus simple que le mot ; « jument » ne peut pas faire partie de son propre sémème."),
      ],
    },
    {
      id: "v10",
      niveau: 1,
      notions: ["morpheme"],
      type: "nombre",
      question: "Combien de morphèmes contient le mot « défaire » ?",
      reponse: 2,
      pourquoi: "Deux : *dé-* (le contraire) et *faire*. Chacun est une unité minimale à la fois de forme et de sens.",
    },
    {
      id: "v11",
      niveau: 1,
      notions: ["multiord"],
      type: "nombre",
      question: "Quelle est la somme des solutions de l'équation x² − 4 = 0 ?",
      reponse: 0,
      pourquoi: "Les solutions sont +2 et −2, dont la somme est nulle : deux racines de même grandeur et de signes opposés, l'exemple que l'auteur transpose aux « qualifications ».",
    },
    // ───────────── niveau 2
    {
      id: "v12",
      niveau: 2,
      notions: ["semiotique"],
      type: "qcm",
      question: "Quels sont les trois termes de la sémiosis chez Peirce ?",
      options: [
        o("Le representamen (le signe), son objet et son interprétant.", "C'est le schéma triadique de Peirce ; l'interprétant est l'effet du signe, lui-même un signe.", true),
        o("Le signifiant, le signifié et le référent.", "Ce mélange n'est pas celui de Peirce : le schéma saussurien est à deux termes."),
        o("Le signe, le code et le message.", "Ce sont les éléments d'un schéma de communication, non la sémiosis de Peirce."),
        o("Le phonème, le morphème et le sème.", "Ce sont des unités d'analyse du langage, non les termes de la sémiosis."),
      ],
    },
    {
      id: "v14",
      niveau: 2,
      notions: ["enonciation"],
      type: "qcm",
      question: "Quelle est la différence entre énonciation et énoncé ?",
      options: [
        o("L'énonciation est l'acte de produire l'énoncé ; l'énoncé en est le résultat.", "C'est la distinction de Benveniste ; l'auteur dit « énoncement » pour l'acte.", true),
        o("L'énonciation est écrite et l'énoncé oral.", "La différence n'est pas celle du canal : l'énonciation est un acte, à l'oral comme à l'écrit."),
        o("L'énoncé est un mot et l'énonciation une phrase.", "Les deux ne se distinguent pas par la longueur."),
        o("L'énoncé est vrai ou faux, l'énonciation toujours vraie.", "Une énonciation n'est pas « vraie » : c'est un acte, non un contenu."),
      ],
    },
    {
      id: "v15",
      niveau: 2,
      notions: ["enonciation"],
      type: "qcm",
      question: "Dans « Marie fait venir Paul » (factitif), qui accomplit l'action de venir ?",
      options: [
        o("Paul.", "Dans un factitif, le sujet grammatical fait faire ; celui qui réalise l'action est l'autre.", true),
        o("Marie.", "Marie est la cause, non celle qui vient."),
        o("Les deux ensemble.", "Le factitif sépare celui qui fait faire de celui qui fait."),
        o("Personne : la phrase est impersonnelle.", "La phrase a deux acteurs bien distincts."),
      ],
    },
    {
      id: "v17",
      niveau: 2,
      notions: ["oppositions"],
      type: "qcm",
      question: "Lequel de ces couples est formé de termes réciproques (converses) ?",
      options: [
        o("Acheter et vendre.", "Si A achète à B, alors B vend à A : chacun se définit par l'autre.", true),
        o("Bon et méchant.", "Ce sont des contraires graduables : il y a des degrés entre eux, et la source se trompe en les classant parmi les réciproques."),
        o("Marié et célibataire.", "Ce sont des contradictoires (complémentaires) : l'un et un seul s'applique."),
        o("Monter et descendre.", "Ce sont des opposés directionnels, qui ne sont pas converses."),
      ],
    },
    {
      id: "v18",
      niveau: 2,
      notions: ["quantification"],
      type: "equivalence",
      a: "∀x F(x)",
      b: "¬∃x ¬F(x)",
      explication: "Dire que tout est F, c'est dire qu'il n'existe rien qui ne soit pas F : c'est la dualité des quantificateurs, qui est aussi celle du nécessaire et du possible.",
    },
    {
      id: "v19",
      niveau: 2,
      notions: ["semes"],
      type: "formaliser",
      phrase: "Parmi les sièges, il en existe un qui a un dossier mais pas de bras.",
      dictionnaire: { S: "x est un siège", D: "x a un dossier", B: "x a des bras" },
      attendue: "∃x(S(x) ∧ D(x) ∧ ¬B(x))",
    },
    {
      id: "v20",
      niveau: 2,
      notions: ["congruence"],
      type: "nombre",
      question: "Quel est le plus petit entier positif congru à 17 modulo 5 ?",
      reponse: 2,
      pourquoi: "17 − 2 = 15 est divisible par 5, donc 17 et 2 sont congrus modulo 5. Le reste de la division de 17 par 5 est 2.",
    },
    {
      id: "v21",
      niveau: 2,
      notions: ["deixis"],
      type: "qcm",
      question: "Laquelle de ces expressions est un déictique de temps ?",
      options: [
        o("« Hier ».", "Sa référence dépend du moment de l'énonciation : le jour avant celui où l'on parle.", true),
        o("« Le 14 juillet 1789 ».", "Date calendaire : sa référence ne varie pas avec la situation d'énonciation."),
        o("« Le XIXe siècle ».", "Période fixée par le calendrier, non par le moment où l'on parle."),
        o("« Un jour de pluie ».", "Expression indéfinie, qui ne renvoie pas au moment de l'énonciation."),
      ],
    },
    {
      id: "v22",
      niveau: 2,
      notions: ["morpheme"],
      type: "qcm",
      question: "Combien de morphèmes (au sens de Bloomfield) compte « chanteurs » ?",
      options: [
        o("Trois : *chant-*, *-eur*, *-s*.", "La racine, le suffixe de dérivation (celui qui fait) et le pluriel.", true),
        o("Un seul.", "Le mot se décompose en unités plus petites qui ont elles-mêmes un sens."),
        o("Deux : *chanteur* et *-s*.", "*Chanteur* se décompose encore en *chant-* et *-eur*."),
        o("Quatre : *chan-*, *-teu-*, *-r-*, *-s*.", "Ce découpage est phonétique ou syllabique : les segments *-teu-* et *-r-* n'ont pas de sens."),
      ],
    },
    {
      id: "v50",
      niveau: 2,
      notions: ["statut"],
      type: "qcm",
      question: "Lequel de ces termes est un néologisme de l'auteur, sans usage établi en linguistique ?",
      options: [
        o("Idéogone.", "Du grec *idea* et *gonos* : un énoncé qui engendre une signification nouvelle. Il ne figure pas dans les manuels.", true),
        o("Morphème.", "C'est un terme reçu, forgé par Baudouin de Courtenay et fixé par Bloomfield."),
        o("Sème.", "C'est un terme reçu, introduit par Pottier et repris par Greimas."),
        o("Déixis.", "C'est un terme reçu de la linguistique et de la philosophie du langage."),
      ],
    },
    // ───────────── niveau 3
    {
      id: "v24",
      niveau: 3,
      notions: ["assertion"],
      type: "qcm",
      question: "Selon Aristote (*De l'interprétation*, 4), lequel de ces discours n'est pas apophantique ?",
      options: [
        o("« Ô Dieu, accorde-moi la réussite ! »", "La prière est un discours (*logos*), mais elle n'est ni vraie ni fausse : elle n'est pas apophantique.", true),
        o("« Il pleut. »", "C'est une assertion : elle est vraie ou fausse."),
        o("« Socrate est assis. »", "Énoncé susceptible de vrai ou de faux : apophantique."),
        o("« Tout homme est mortel. »", "Proposition catégorique, apophantique."),
      ],
    },
    {
      id: "v27",
      niveau: 3,
      notions: ["phanicite"],
      type: "qcm",
      question: "Dans le *Tractatus*, comment Wittgenstein qualifie-t-il une tautologie ?",
      options: [
        o("*Sinnlos* : dénuée de sens (elle ne dit rien du monde), sans être un non-sens.", "Il distingue *sinnlos* (tautologies et contradictions) de *unsinnig* (le vrai non-sens). L'insémanticité de l'auteur n'est ni l'un ni l'autre.", true),
        o("*Unsinnig* : un pur non-sens.", "Le non-sens, c'est ce qui viole la grammaire logique (« Socrate est identique »), non la tautologie."),
        o("Riche de sens, car toujours vraie.", "Elle est toujours vraie, mais ne dit rien du monde."),
        o("Une proposition élémentaire.", "Une proposition élémentaire peint un état de choses ; la tautologie n'en peint aucun."),
      ],
    },
    {
      id: "v38",
      niveau: 3,
      notions: ["semes"],
      type: "validite",
      premisses: ["∀x(F(x) → S(x))", "∀x(S(x) → M(x))"],
      conclusion: "∀x(F(x) → M(x))",
      explication: "L'hyponymie est transitive : si tout fauteuil est un siège et tout siège un meuble, tout fauteuil est un meuble. C'est le sens d'une relation verticale.",
    },
    {
      id: "v28",
      niveau: 3,
      notions: ["ambothese"],
      type: "qcm",
      question: "Si « grand » est la thèse, lequel de ces termes est parathétique ?",
      options: [
        o("« Vaste ».", "Sens voisin synonymique de la thèse, sans coïncider avec elle ni s'y opposer.", true),
        o("« Minuscule ».", "C'est l'antithèse (terme opposé)."),
        o("« À la fois grand et petit ».", "C'est une ambothèse (réunion des deux opposés)."),
        o("Un état où grand et petit ne sont pas encore distingués.", "C'est l'antéthèse."),
      ],
    },
    {
      id: "v29",
      niveau: 3,
      notions: ["communication"],
      type: "qcm",
      question: "Qu'est-ce qui distingue le raisonnement discursif de l'intuition ?",
      options: [
        o("Le discursif procède par étapes ; l'intuition saisit d'un seul coup, sans l'appui de la réflexion.", "C'est la distinction de l'auteur, qu'on retrouve chez Kant et chez Descartes (intuition et déduction).", true),
        o("Le discursif est faux et l'intuition vraie.", "La différence ne tient pas à la vérité mais à la manière de procéder."),
        o("Le discursif est oral et l'intuition écrite.", "La distinction ne concerne pas le canal."),
        o("L'intuition exige un exemple, le discursif non.", "L'exemple et l'analogie servent la communication, non cette distinction."),
      ],
    },
    {
      id: "v30",
      niveau: 3,
      notions: ["communication"],
      type: "vraifaux",
      affirmation: "Le mot « performance » vient d'abord du vocabulaire des parieurs sur les chevaux de course.",
      juste: false,
      pourquoi: "*To perform* vient de l'ancien français *parfournir* (accomplir), par l'anglo-normand ; le sens sportif (résultat d'un cheval, puis d'un athlète) est dérivé et date du XIXe siècle.",
    },
    {
      id: "v31",
      niveau: 3,
      notions: ["multiord"],
      type: "qcm",
      question: "Pourquoi « loi de commutativité » est-il un nom fautif pour la règle que l'auteur applique aux sèmes ?",
      options: [
        o("Parce que la règle utilisée est celle des signes (négatif fois négatif donne positif), alors que la commutativité dit que ab = ba.", "Ce sont deux propriétés distinctes de la multiplication.", true),
        o("Parce que la multiplication n'est jamais commutative.", "La multiplication des nombres usuels l'est ; ce n'est pas l'objection."),
        o("Parce que les sèmes sont des nombres.", "Les sèmes ne sont pas des nombres, et c'est un problème de l'analogie, non de ce nom."),
        o("Parce que la commutativité est une règle de l'addition seulement.", "Elle vaut pour l'addition et la multiplication des nombres usuels."),
      ],
    },
    {
      id: "v32",
      niveau: 3,
      notions: ["multiord"],
      type: "vraifaux",
      affirmation: "La double négation *¬¬p* équivaut à *p* en logique classique comme en logique intuitionniste.",
      juste: false,
      pourquoi: "Seule la direction *p* vers *¬¬p* est valide en logique intuitionniste : avoir une preuve de *p* donne une preuve que *p* n'est pas absurde, mais la réciproque exigerait de tirer *p* d'une absurdité de l'absurdité, ce que le constructivisme refuse. En classique, l'équivalence est complète.",
    },
    {
      id: "v35",
      niveau: 3,
      notions: ["deixis"],
      type: "qcm",
      question: "Que désigne l'*origo* du champ déictique de Bühler ?",
      options: [
        o("Le point d'origine des coordonnées déictiques : « je, ici, maintenant ».", "Tout déictique se repère par rapport à ce point, qui est celui du locuteur.", true),
        o("L'origine étymologique d'un mot.", "C'est l'étymologie, sans rapport."),
        o("Le premier mot d'une phrase.", "L'origo n'est pas une position dans la phrase."),
        o("Le sens littéral d'un mot, opposé à la connotation.", "C'est la dénotation de Hjelmslev et de Barthes."),
      ],
    },
    {
      id: "v36",
      niveau: 3,
      notions: ["quantification"],
      type: "formaliser",
      phrase: "Aucun cheval n'est ailé.",
      dictionnaire: { C: "x est un cheval", A: "x est ailé" },
      attendue: "¬∃x(C(x) ∧ A(x))",
    },
    {
      id: "v44",
      niveau: 3,
      notions: ["references"],
      type: "qcm",
      question: "Qu'est-ce que la « logique dynamique du contradictoire » de Lupasco ?",
      options: [
        o("Une logique où des tendances antagonistes (actualisation et potentialisation) laissent place à un tiers inclus.", "C'est la logique du contradictoire de Lupasco, qui n'a rien à voir avec la logique dynamique des programmes.", true),
        o("La logique dynamique des programmes ([α]φ).", "Cette logique a été introduite pour raisonner sur des programmes ; elle n'a pas de lien avec Lupasco."),
        o("Une logique qui rejette le principe d'identité.", "Elle n'abandonne pas l'identité ; elle fait de la contradiction un moteur du réel."),
        o("La théorie du syllogisme d'Aristote.", "La syllogistique est la logique des termes, non celle du contradictoire dynamique."),
      ],
    },
    {
      id: "v48",
      niveau: 3,
      notions: ["symbole"],
      type: "qcm",
      question: "Pourquoi Saussure refuse-t-il d'appeler le signe linguistique un « symbole » ?",
      options: [
        o("Parce que le symbole n'est jamais tout à fait arbitraire, alors que le signe linguistique l'est.", "Dans le *Cours*, la balance, symbole de la justice, ne pourrait pas être remplacée par n'importe quoi. Chez Peirce, au contraire, le symbole est le signe le plus conventionnel.", true),
        o("Parce que le symbole ressemble toujours à la chose.", "C'est l'icône chez Peirce ; Saussure parle d'un reste de lien naturel, non d'une ressemblance générale."),
        o("Parce que le symbole est écrit et le signe oral.", "La différence n'est pas celle du canal."),
        o("Parce que le symbole est un signe naturel.", "Le symbole peut être conventionnel ; ce n'est pas une affaire de nature."),
      ],
    },
    // ───────────── niveau 4
    {
      id: "v37",
      niveau: 4,
      notions: ["semes"],
      type: "modele",
      structure: SIEGES,
      formule: "∀x((U(x) ∧ D(x) ∧ ¬B(x)) → x = a)",
    },
    {
      id: "v39",
      niveau: 4,
      notions: ["semes"],
      type: "validite",
      premisses: ["∀x(J(x) → (C(x) ∧ F(x)))", "C(a)", "F(a)"],
      conclusion: "J(a)",
      explication: "Le sémème de « jument » donne des conditions nécessaires, pas suffisantes : une pouliche est un cheval et une femelle, sans être une jument (il lui manque le trait /adulte/).",
    },
    {
      id: "v40",
      niveau: 4,
      notions: ["congruence"],
      type: "validite",
      premisses: ["a = b", "F(a)"],
      conclusion: "F(b)",
      explication: "C'est la remplaçabilité sans incidence : si a et b sont identiques, ce qui est vrai de l'un est vrai de l'autre (loi de Leibniz).",
    },
    {
      id: "v41",
      niveau: 4,
      notions: ["multiord"],
      type: "qcm",
      question: "Pourquoi « pas malheureux » ne ramène-t-il pas à « heureux », contrairement à la règle des signes ?",
      options: [
        o("Parce que « heureux » et « malheureux » sont des contraires, non des contradictoires : on peut n'être ni l'un ni l'autre.", "La double négation ne ramène à l'affirmation que pour une négation contradictoire ; avec un contraire, « pas malheureux » est une litote.", true),
        o("Parce que « heureux » n'a pas de négation.", "Il en a une, qui est « malheureux » ou « pas heureux »."),
        o("Parce que la double négation est interdite en français.", "Elle existe en français ; elle n'a simplement pas cette force."),
        o("Parce que la règle des signes ne vaut qu'en géométrie.", "Elle vaut en arithmétique ; la question est son application aux significations."),
      ],
    },
    {
      id: "v46",
      niveau: 4,
      notions: ["references"],
      type: "qcm",
      question: "Laquelle de ces propositions n'est pas l'une des trois définitions de la connaissance examinées dans le *Théétète* ?",
      options: [
        o("La connaissance est la contemplation immédiate du Bien.", "Cette thèse n'est pas examinée dans le dialogue.", true),
        o("La connaissance est la sensation.", "C'est la première définition, liée à la thèse de Protagoras que Socrate réfute."),
        o("La connaissance est l'opinion vraie.", "C'est la deuxième définition."),
        o("La connaissance est l'opinion vraie accompagnée d'une explication (*logos*).", "C'est la troisième définition, qui ne parvient pas non plus à s'imposer."),
      ],
    },
    // ───────────── niveau 5
    {
      id: "v43",
      niveau: 5,
      notions: ["assertion"],
      type: "qcm",
      question: "Dans « si p alors q », quel est le statut de p, d'après la remarque de Geach sur l'assertion ?",
      options: [
        o("Il est considéré mais non asserté : même contenu que dans « p » seul, force différente.", "C'est le point de Geach (1965) : le contenu est le même, mais l'assertion y est absente.", true),
        o("Il est asserté, comme dans « p » seul.", "Si p était asserté dans l'implication, la phrase affirmerait p, ce qu'elle ne fait pas."),
        o("Il est faux.", "Rien n'oblige p à être faux : on peut proposer une condition qui se réalise."),
        o("Il est ambigu.", "Ce n'est pas une affaire d'ambiguïté, mais de force."),
      ],
    },
    {
      id: "v49",
      niveau: 5,
      notions: ["denotation"],
      type: "qcm",
      question: "En admettant, comme Quine, que tout animal doté d'un cœur ait des reins et inversement, que peut-on dire de « animal à cœur » et « animal à reins » ?",
      options: [
        o("Ils ont la même extension, mais des intensions différentes.", "Ils s'appliquent aux mêmes animaux, tout en enfermant des traits différents : c'est la leçon du couple extension et intension.", true),
        o("Ils ont la même intension, mais des extensions différentes.", "L'intension est ici différente (cœur et reins sont des organes distincts), et l'extension identique."),
        o("Ils ont la même extension et la même intension.", "Les deux traits sont distincts : ce serait confondre extension et intension."),
        o("Ils n'ont ni la même extension ni la même intension.", "Par hypothèse, les mêmes animaux sont désignés."),
      ],
    },
  ],
};
