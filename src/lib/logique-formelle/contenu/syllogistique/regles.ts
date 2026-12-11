import type { Chapitre, Exercice } from "../types";
import type { Categorique, PointDeVue, Syllogisme, TypeCat } from "../types-termes";

const c = (type: TypeCat, sujet: string, predicat: string): Categorique => ({ type, sujet, predicat });
const sy = (majeure: Categorique, mineure: Categorique, conclusion: Categorique): Syllogisme => ({ majeure, mineure, conclusion });
const trad: PointDeVue = "traditionnel";
const bool: PointDeVue = "booleen";

type Roles = { S: string; P: string; M: string };
/** Le syllogisme d'un mode (trois lettres) et d'une figure, avec ces termes pour S, P et M. */
function mk(mode: string, figure: 1 | 2 | 3 | 4, t: Roles): Syllogisme {
  const [a, b, d] = mode.split("") as TypeCat[];
  const majeure = figure === 1 || figure === 3 ? c(a, t.M, t.P) : c(a, t.P, t.M);
  const mineure = figure === 1 || figure === 2 ? c(b, t.S, t.M) : c(b, t.M, t.S);
  return sy(majeure, mineure, c(d, t.S, t.P));
}

const CHIEN: Roles = { S: "chien", P: "reptile", M: "mammifère" };
const CHAT: Roles = { S: "chat", P: "chien", M: "mammifère" };
const ELEVE: Roles = { S: "élève", P: "diplômé", M: "travailleur" };
const NAGEUR: Roles = { S: "nageur", P: "mammifère", M: "marin" };
const POETE: Roles = { S: "poète", P: "musicien", M: "artiste" };
const FRUIT: Roles = { S: "fruit", P: "sucré", M: "mûr" };

export const regles: Chapitre = {
  id: "regles",
  titre: "Les règles et les noms des modes",
  resume: "Les règles de validité et les sophismes correspondants ; les 15 modes valides et les 24 traditionnels ; les noms mnémotechniques.",
  notions: [
    { id: "regle-moyen", nom: "Le moyen terme distribué (sophisme du moyen non distribué)" },
    { id: "regle-extremes", nom: "Les termes distribués de la conclusion (illicite majeur, illicite mineur)" },
    { id: "regle-qualite", nom: "Les règles de qualité (deux négatives, négative si et seulement si une prémisse négative)" },
    { id: "regle-particulieres", nom: "Les règles de quantité (deux particulières, conclusion universelle)" },
    { id: "regle-existentielle", nom: "La règle existentielle et le sophisme existentiel" },
    { id: "completude-regles", nom: "Les règles suffisent : validité par les règles" },
    { id: "quinze-modes", nom: "Les 15 modes valides (point de vue booléen)" },
    { id: "vingt-quatre-modes", nom: "Les 24 modes traditionnels et les modes affaiblis" },
    { id: "noms-modes", nom: "Les noms mnémotechniques et le vers « Barbara, Celarent… »" },
    { id: "lire-nom", nom: "Lire un nom : voyelles, figure, initiale" },
    { id: "procedure", nom: "Démarche : tester un syllogisme" },
    { id: "contre-exemple-termes", nom: "Réfuter un mode par des termes concrets (méthode d'Aristote)" },
    { id: "tamis-port-royal", nom: "Tamiser les 64 triplets : la méthode de Port-Royal" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Au lieu de tout tester : des règles",
      blocs: [
        {
          b: "p",
          t: "Il y a 256 combinaisons de mode et de figure (voir le chapitre « Le syllogisme catégorique »). On pourrait les examiner une à une, avec les diagrammes de Venn, qui font l'objet du chapitre « Les diagrammes de Venn ». Les logiciens ont trouvé mieux : un petit nombre de **règles** qui, prises ensemble, décident de la validité d'un syllogisme d'un coup d'œil. Chaque règle a son pendant négatif : un **sophisme**, c'est-à-dire la faute commise quand on la viole.",
        },
        {
          b: "p",
          t: "La clé de ces règles est la notion de **distribution** (voir le chapitre « Les propositions catégoriques »). Souviens-toi : le sujet des universelles et le prédicat des négatives sont distribués ; rien d'autre.",
        },
        {
          b: "retenir",
          titre: "la distribution en une ligne",
          t: "A : S. E : S et P. I : rien. O : P.",
        },
        {
          b: "histoire",
          titre: "les règles du syllogisme",
          t: "Les règles ont été formulées par les logiciens médiévaux, qui les résumaient en vers latins, puis reprises dans la *Logique* de Port-Royal (Arnauld et Nicole, 1662). Un de ces vers dit l'essentiel : « *Distribuas medium, nec quartus terminus adsit ; utraque nec praemissa negans nec particularis ; sectetur partem conclusio deteriorem ; et non distribuat nisi cum praemissa* » (distribue le moyen, pas de quatrième terme, ni deux prémisses négatives ni deux particulières, la conclusion suit la plus faible des prémisses, et ne distribue un terme que si la prémisse le distribue). Aristote, lui, justifie ses syllogismes un à un, en les ramenant aux modes parfaits de la première figure ; l'idée d'un contrôle par règles générales est postérieure.",
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles et leurs sophismes",
      blocs: [
        {
          b: "p",
          t: "Pour un syllogisme à trois termes bien formé (voir le chapitre « Le syllogisme catégorique » : exactement trois termes, chacun pris dans le même sens), voici les règles. Les six premières valent aux deux points de vue ; la septième est propre au point de vue booléen.",
        },
        {
          b: "def",
          titre: "règle 1 : le moyen terme doit être distribué au moins une fois",
          t: [
            "Dans les prémisses, le moyen terme est distribué dans l'une au moins. Sinon, la violation s'appelle le sophisme du **moyen non distribué**.",
            "Pourquoi ? Si M n'est jamais distribué, S et P se rapportent peut-être à des **parties différentes** de M : rien ne les relie.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: mk("AAA", 2, CHAT),
          titre: "Moyen non distribué",
          legende: "Les chiens sont des mammifères ; les chats sont des mammifères ; donc les chats sont des chiens. « Mammifère » est prédicat de deux A : il n'est distribué nulle part.",
        },
        {
          b: "def",
          titre: "règle 2 : un terme distribué dans la conclusion doit l'être dans sa prémisse",
          t: [
            "Si un terme extrême est distribué dans la conclusion, il l'est aussi dans la prémisse où il figure. La violation pour le majeur est l'**illicite majeur**, pour le mineur l'**illicite mineur**.",
            "Pourquoi ? La conclusion parlerait de **tous** les individus d'un terme alors que les prémisses n'en disaient que de certains : elle en dirait plus qu'on ne sait.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: mk("AEE", 1, { S: "chat", P: "mammifère", M: "chien" }),
          titre: "Illicite majeur",
          legende: "Tout chien est mammifère ; aucun chat n'est chien ; donc aucun chat n'est mammifère. « Mammifère » est distribué dans la conclusion (prédicat d'une E), pas dans la majeure (prédicat d'un A).",
        },
        {
          b: "syllogisme",
          syllogisme: sy(c("A", "chien", "mammifère"), c("A", "mammifère", "vertébré"), c("A", "vertébré", "chien")),
          titre: "Illicite mineur",
          legende: "Tout chien est mammifère ; tout mammifère est vertébré ; donc tout vertébré est chien. « Vertébré » est distribué dans la conclusion (sujet d'un A), pas dans la mineure (prédicat d'un A).",
        },
        {
          b: "def",
          titre: "règle 3 : de deux prémisses négatives, rien ne se conclut",
          t: [
            "Violation : le sophisme des **prémisses exclusives**.",
            "Pourquoi ? Une prémisse négative **sépare** deux classes. Deux séparations ne relient rien : que S et P soient tous deux séparés de M ne dit rien de leur rapport mutuel.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: mk("EEE", 1, CHIEN),
          titre: "Prémisses exclusives",
          legende: "Aucun mammifère n'est reptile ; aucun chien n'est mammifère ; donc aucun chien n'est reptile. La conclusion est vraie, mais elle ne suit pas des prémisses.",
        },
        {
          b: "def",
          titre: "règle 4 : une prémisse négative donne une conclusion négative",
          t: [
            "Si l'une des prémisses est négative, la conclusion est négative. Violation : **conclusion affirmative tirée d'une prémisse négative**.",
            "Pourquoi ? Une conclusion affirmative dit que S et P sont *liés* ; une prémisse négative ne peut en établir que la séparation.",
          ],
        },
        {
          b: "def",
          titre: "règle 5 : une conclusion négative exige une prémisse négative",
          t: [
            "Si la conclusion est négative, l'une des prémisses l'est. Violation : **conclusion négative tirée de prémisses affirmatives**.",
            "Pourquoi ? Deux affirmations ne font que *rapprocher* des classes ; elles ne peuvent séparer S de P.",
          ],
        },
        {
          b: "rem",
          titre: "règles 4 et 5 ensemble",
          t: "Avec la règle 3, elles disent : **il y a exactement une prémisse négative si et seulement si la conclusion est négative**. La qualité de la conclusion est entièrement déterminée par celle des prémisses.",
        },
        {
          b: "def",
          titre: "règle 6 : deux prémisses particulières ne concluent rien ; une prémisse particulière donne une conclusion particulière",
          t: [
            "Deux prémisses particulières n'ont pas de conclusion, et si une seule l'est, la conclusion est particulière. Les violations ont pour noms : **deux particulières** et **conclusion universelle tirée d'une prémisse particulière**.",
            "Pourquoi ? Cette règle est une **conséquence** des précédentes : avec une particulière, les prémisses distribuent trop peu de termes pour satisfaire les règles 1 à 5. On la retient comme raccourci pratique plus que comme une règle indépendante.",
          ],
        },
        {
          b: "def",
          titre: "règle 7 (point de vue booléen) : pas de conclusion particulière à partir de deux universelles",
          t: [
            "Au point de vue booléen, on ne tire pas de conclusion particulière de deux prémisses universelles. Violation : le **sophisme existentiel**.",
            "Pourquoi ? Les universelles n'affirment l'existence d'aucun individu ; la particulière en affirme un. Elle n'est valide qu'**à condition de supposer** qu'un terme n'est pas vide (voir plus bas).",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: mk("AAI", 1, { S: "chien", P: "vertébré", M: "mammifère" }),
          pointDeVue: "booleen",
          titre: "Sophisme existentiel",
          legende: "Tout mammifère est vertébré ; tout chien est mammifère ; donc quelque chien est vertébré. Au point de vue booléen, rien ne prouve qu'il existe des chiens. C'est Barbari, valide seulement au point de vue traditionnel.",
        },
        {
          b: "thm",
          nom: "Les règles suffisent",
          t: "Un syllogisme à trois termes est valide **si et seulement si** il respecte les règles 1 à 5 et (au point de vue booléen) la règle 7. Au point de vue traditionnel, les règles 1 à 5 suffisent : la règle 7 y est levée. La règle 6 découle des autres.",
          preuve: "Chaque règle exprime une condition nécessaire : si elle est violée, on construit un contre-modèle avec les diagrammes de Venn (chapitre « Les diagrammes de Venn »). Réciproquement, on vérifie que les 256 combinaisons de mode et de figure qui satisfont toutes les règles sont exactement les 15 modes valides (booléen) ou les 24 modes valides (traditionnel). Cette énumération est finie ; elle est confirmée mode par mode par les diagrammes de Venn.",
        },
        {
          b: "piege",
          titre: "violer une règle, c'est être invalide ; l'inverse n'est pas vrai de la conclusion",
          t: "Un syllogisme qui viole une règle est **invalide**, mais cela ne dit pas que sa **conclusion** est fausse : l'exemple de la règle 3 a une conclusion vraie. Un syllogisme invalide est un *mauvais chemin* ; il peut aboutir par hasard à une vérité. Pour montrer qu'un syllogisme est invalide, on cherche un contre-modèle : un cas où les prémisses sont vraies et la conclusion fausse (le diagramme de Venn en donne un).",
        },
      ],
    },
    {
      id: "modes",
      titre: "Les modes valides",
      blocs: [
        {
          b: "p",
          t: "En appliquant ces règles aux 256 combinaisons, il ne reste que **15 modes valides** au point de vue booléen, et **24** au point de vue traditionnel (les 15 plus 9 modes dits « affaiblis »). Ce sont ceux que les médiévaux ont nommés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Figure 1", t: "Valides : **Barbara** (AAA), **Celarent** (EAE), **Darii** (AII), **Ferio** (EIO). Affaiblis : Barbari (AAI), Celaront (EAO)." },
            { titre: "Figure 2", t: "Valides : **Cesare** (EAE), **Camestres** (AEE), **Festino** (EIO), **Baroco** (AOO). Affaiblis : Cesaro (EAO), Camestros (AEO)." },
            { titre: "Figure 3", t: "Valides : **Datisi** (AII), **Disamis** (IAI), **Ferison** (EIO), **Bocardo** (OAO). Affaiblis : Darapti (AAI), Felapton (EAO)." },
            { titre: "Figure 4", t: "Valides : **Camenes** (AEE ; Calemes dans certains manuels), **Dimaris** (IAI), **Fresison** (EIO). Affaiblis : Bramantip (AAI), Fesapo (EAO), Calemos (AEO)." },
          ],
        },
        {
          b: "retenir",
          titre: "le compte",
          t: [
            "Modes valides au point de vue booléen : 4 + 4 + 4 + 3 = **15**.",
            "Modes affaiblis (valides seulement au traditionnel) : 2 + 2 + 2 + 3 = **9**.",
            "Total traditionnel : **24** sur 256 combinaisons, soit moins d'une sur dix ; 15 au booléen, moins d'une sur seize.",
          ],
        },
        {
          b: "h",
          t: "Les modes affaiblis et la présupposition",
        },
        {
          b: "p",
          t: "Les neuf modes affaiblis ont tous une conclusion **particulière** tirée de deux prémisses **universelles** : ils violent la règle 7. Ils ne sont valides qu'en supposant qu'un terme n'est pas vide (le point de vue traditionnel suppose tous les termes non vides). La présupposition minimale est la suivante :",
        },
        {
          b: "cartes",
          items: [
            { titre: "S non vide", t: "Barbari, Celaront, Cesaro, Camestros, Calemos. Ces cinq modes sont obtenus en **affaiblissant la conclusion** d'un mode universel de la même figure (Barbara, Celarent, Cesare, Camestres, Camenes) : si la conclusion « Tout S est P » est valide, « Quelque S est P » l'est aussi, à condition qu'il y ait des S." },
            { titre: "M non vide", t: "Darapti, Felapton, Fesapo. Le moyen terme joue le rôle de témoin : s'il existe un M, il est dans S et dans P." },
            { titre: "P non vide", t: "Bramantip : « Tout P est M ; tout M est S ; donc quelque S est P ». Il faut des P pour que la chaîne P, M, S ait un élément." },
          ],
        },
        {
          b: "rem",
          titre: "chez Aristote",
          t: "Aristote reconnaît Darapti et Felapton (il les prouve par conversion ou par une construction dite *ecthèse*, qui choisit un individu témoin) ; sa syllogistique suppose les termes non vides. Il ne compte pas les modes de la quatrième figure comme tels, ni les modes affaiblis par subalternation de la conclusion (Barbari, Celaront…), qui sont de simples affaiblissements. Les noms de la quatrième figure varient d'un manuel à l'autre. Le mode AEE-4 s'appelle **Camenes** dans le vers traditionnel cité plus bas, **Calemes** dans de nombreux manuels ; l'affaibli AEO-4 se nomme alors Calemos, nom que ce chapitre garde. De même Bramantip s'écrit aussi Bamalip, Dimaris Dimatis, Fresison Fresismo.",
        },
        {
          b: "h",
          t: "Tamiser les 64 triplets : la méthode de Port-Royal",
        },
        {
          b: "p",
          t: "Port-Royal ne passe pas par les 256 combinaisons de mode et de figure : il examine d'abord les 4 × 4 × 4 = 64 **triplets** de propositions (majeure, mineure, conclusion), sans figure, et élimine ceux que les règles générales excluent. Voici le tamis, avec les nombres recomptés.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Deux prémisses négatives** (E ou O) **ou deux prémisses particulières** (I ou O) : 16 + 16 − 4 = **28** triplets. Chaque cas donne 4 couples de prémisses × 4 conclusions = 16 triplets ; les couples dont les deux prémisses sont O comptent dans les deux cas, soit 4 triplets à ne pas compter deux fois.",
            "Parmi les 36 restants, ceux dont **la conclusion est plus forte que la plus faible prémisse** (affirmative alors qu'une prémisse est négative, ou universelle alors qu'une prémisse est particulière) : **20** triplets.",
            "Parmi les 16 restants, ceux qui tirent une **conclusion négative de deux prémisses affirmatives** (AAE, AAO, AIO, IAO) : **4** triplets.",
            "Il reste douze triplets. **IEO** n'est valide dans aucune figure, et **AEO** n'a pour seuls modes que Camestros et Calemos, des modes affaiblis que Port-Royal ne compte pas : **2** de plus.",
          ],
        },
        {
          b: "p",
          t: "Il reste donc 64 − 28 − 20 − 4 − 2 = **10** triplets, dits « concluants » : quatre affirmatifs (AAA, AII, AAI, IAI) et six négatifs (EAE, AEE, EAO, AOO, OAO, EIO). Ils ne tiennent pas compte de la figure : un même triplet peut être valide en plusieurs figures.",
        },
        {
          b: "rem",
          titre: "4 + 4 + 6 + 5 = 19",
          t: "Par figure, Port-Royal compte 4 modes en première (AAA, AII, EAE, EIO), 4 en deuxième (EAE, AEE, EIO, AOO), 6 en troisième (AAI, AII, IAI, EAO, EIO, OAO) et 5 en quatrième (AAI, IAI, AEE, EAO, EIO), soit **19** modes : exactement les 19 noms du vers mnémotechnique. Ce sont les 15 modes valides au point de vue booléen plus quatre modes affaiblis, Darapti, Felapton, Bramantip et Fesapo. Port-Royal ne compte pas les cinq autres modes affaiblis (Barbari, Celaront, Cesaro, Camestros, Calemos), qu'il juge superflus : leur conclusion particulière est déjà contenue dans la conclusion universelle d'un mode de la même figure.",
        },
        {
          b: "cartes",
          items: [
            { titre: "BAR-BA-RA", t: "« Quiconque laisse mourir de faim ceux qu'il doit nourrir est homicide ; les riches qui ne donnent pas l'aumône dans les nécessités publiques le font ; donc ils sont homicides. » Chaque syllabe code une proposition : A (majeure), A (mineure), A (conclusion)." },
            { titre: "CE-LA-RENT", t: "Exemple dans le goût de Port-Royal : « Nul voleur impénitent ne peut espérer être sauvé ; tout usurier qui garde son gain mal acquis est voleur impénitent ; donc nul usurier de ce genre ne peut l'espérer. » Voyelles E, A, E." },
            { titre: "DA-RI-I", t: "« Tout ce qui sert au salut est avantageux ; certaines afflictions servent au salut ; donc certaines afflictions sont avantageuses. » Voyelles A, I, I." },
            { titre: "FE-RI-O", t: "« Ce qui est suivi d'un juste repentir n'est jamais à souhaiter ; il y a des plaisirs suivis d'un juste repentir ; donc il y a des plaisirs qui ne sont pas à souhaiter. » Voyelles E, I, O." },
          ],
        },
      ],
    },
    {
      id: "noms",
      titre: "Les noms et le vers mnémotechnique",
      blocs: [
        {
          b: "p",
          t: "Pour retenir les modes valides, les logiciens du Moyen Âge leur ont donné des **noms latinisés** dont les lettres portent de l'information. Ils tiennent en un vers, que des générations d'étudiants ont su par cœur.",
        },
        {
          b: "rem",
          titre: "le vers traditionnel",
          t: [
            "*Barbara, Celarent, Darii, Ferioque prioris ;*",
            "*Cesare, Camestres, Festino, Baroco secundae ;*",
            "*Tertia Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison habet ;*",
            "*Quarta insuper addit Bramantip, Camenes, Dimaris, Fesapo, Fresison.*",
            "« La première figure a Barbara, Celarent, Darii et Ferio ; la deuxième, Cesare, Camestres, Festino et Baroco ; la troisième a Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison ; la quatrième ajoute Bramantip, Camenes, Dimaris, Fesapo, Fresison. »",
          ],
        },
        {
          b: "p",
          t: "Ces noms sont attribués aux logiciens du XIIIᵉ siècle (Guillaume de Sherwood et Pierre d'Espagne, dans leurs manuels de logique). Le vers cité ne donne que **19 noms** : les 15 modes valides et quatre modes affaiblis (Darapti, Felapton, Bramantip, Fesapo) ; sa dernière ligne, pour la quatrième figure, est plus tardive. Les cinq autres noms affaiblis (Barbari, Celaront, Cesaro, Camestros, Calemos) ont été ajoutés ensuite pour compléter la liste des 24. Chacun contient trois **voyelles**, qui sont les trois lettres du mode, et des **consonnes**, qui encodent des opérations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les voyelles : le mode", t: "Les trois voyelles A, E, I, O donnent la forme de la majeure, de la mineure et de la conclusion. **Festino** : E, I, O : majeure E, mineure I, conclusion O. **Darapti** : A, A, I." },
            { titre: "Le vers : la figure", t: "La place du nom dans le vers donne la figure : Barbara, Celarent, Darii, Ferio sont de la première ; Cesare, Camestres, Festino, Baroco de la deuxième ; etc." },
            { titre: "L'initiale : la cible de la réduction", t: "B, C, D, F : le mode de la **première figure** auquel on ramène le syllogisme. **Cesare** et **Camestres** se ramènent à **Celarent** (initiale C) ; **Festino** et **Ferison** à **Ferio** (F) ; **Darapti** et **Datisi** à **Darii** (D)." },
            { titre: "Les consonnes s, p, m, c : les opérations", t: "Les lettres **s, p, m, c** commandent les opérations de la réduction ; leur sens et leur mise en œuvre sont l'objet du chapitre « La réduction à la première figure »." },
          ],
        },
        {
          b: "ex",
          titre: "décoder Bocardo",
          t: "Bocardo : voyelles **o, a, o** : mode OAO ; vers : troisième figure ; initiale **B** : se ramène à Barbara ; la lettre **c** indique qu'on le démontre par l'absurde. Bocardo est donc : « Quelque M n'est pas P ; tout M est S ; donc quelque S n'est pas P ».",
        },
        {
          b: "ex",
          titre: "décoder Darapti",
          t: "Darapti : voyelles **a, a, i** : mode AAI ; troisième figure ; initiale **D** : se ramène à Darii ; la lettre **p** après la deuxième voyelle indique qu'on convertit la mineure par accident. C'est un mode **affaibli** (il suppose que M n'est pas vide).",
        },
        {
          b: "piege",
          titre: "le nom ne dit pas si le mode est valide en logique moderne",
          t: "Les 24 noms sont ceux des modes valides au point de vue traditionnel ; neuf d'entre eux (Barbari, Celaront, Cesaro, Camestros, Calemos, Darapti, Felapton, Fesapo, Bramantip) n'ont pas de validité inconditionnelle. Un mode sans nom (AAA en figure 2, par exemple) est invalide.",
        },
      ],
    },
    {
      id: "demarche",
      titre: "Tester un syllogisme",
      blocs: [
        {
          b: "p",
          t: "Voici une démarche complète, de la phrase au verdict.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Mets le raisonnement en **forme standard** : majeure, mineure, conclusion ; trois termes S, P, M.",
            "Lis la **figure** (place de M) et le **mode** (trois lettres).",
            "Si le mode et la figure ont un **nom** parmi les 24, le syllogisme est valide (au point de vue traditionnel ; au booléen, hors des neuf modes affaiblis).",
            "Sinon, cherche la **règle violée** : moyen non distribué ? illicite ? deux négatives ? qualités incompatibles ? existentiel ?",
            "Pour **prouver** l'invalidité, donne un contre-modèle : un cas où les prémisses sont vraies et la conclusion fausse (le diagramme de Venn en fournit un).",
          ],
        },
        {
          b: "ex",
          titre: "un exemple complet",
          t: [
            "« Aucun reptile n'est mammifère ; quelque reptile est marin ; donc quelque marin n'est pas mammifère. »",
            "S : marin ; P : mammifère ; M : reptile. M est sujet des deux prémisses : figure 3. Modes : E, I, O. EIO en figure 3 s'appelle Ferison : il est valide.",
            "Contrôle par les règles : le moyen (sujet d'une E) est distribué ; le majeur « mammifère », distribué dans la conclusion O, l'est aussi dans la majeure E ; il y a une prémisse négative et la conclusion est négative ; une prémisse particulière et une conclusion particulière. Aucune règle n'est violée.",
            "Pour un cas invalide, reprends le syllogisme du moyen non distribué (AAA en figure 2, plus haut) : il n'a aucun nom, il viole la règle 1, et le contre-modèle est un chat qui est mammifère sans être un chien : les prémisses sont vraies, la conclusion est fausse.",
          ],
        },
        {
          b: "h",
          t: "Réfuter par des termes : la méthode d'Aristote",
        },
        {
          b: "p",
          t: "Aristote n'a ni diagrammes ni règles de distribution : pour montrer que deux prémisses ne permettent aucune conclusion, il exhibe des **termes concrets**. Il cherche deux triplets de termes qui rendent vraies les mêmes prémisses, l'un avec une conclusion universelle affirmative vraie (« tout S est P »), l'autre avec une universelle négative vraie (« nul S n'est P »). Si les deux existent, aucune conclusion ne suit nécessairement : une conclusion affirmative est incompatible avec une négative, et pourtant l'une et l'autre sont compatibles avec les prémisses. Aujourd'hui on dit : on a deux **contre-exemples**, ou deux contre-modèles ; c'est l'ancêtre de la méthode sémantique.",
        },
        {
          b: "ex",
          titre: "les prémisses « Tout homme est animal ; nul cheval n'est homme »",
          t: [
            "Termes (animal, homme, cheval) : tout homme est animal, nul cheval n'est homme, et tout cheval est animal (conclusion A vraie).",
            "Termes (animal, homme, pierre) : tout homme est animal, nulle pierre n'est homme, et nulle pierre n'est animal (conclusion E vraie).",
            "Les deux conclusions contraires sont possibles avec les mêmes prémisses : de « Tout M est P » et de « Nul S n'est M », rien ne suit. Même méthode pour deux prémisses E : (science, ligne, médecine) donne « toute médecine est science », (science, ligne, unité) donne « nulle unité n'est science ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Majeure particulière, mineure A", t: "« Quelque état est bon ; toute prudence est un état » : toute prudence est bonne (A vraie). « Quelque état est bon ; toute ignorance est un état » : nulle ignorance n'est bonne (E vraie). Rien ne suit de « Quelque M est P ; tout S est M »." },
            { titre: "Majeure A, mineure O", t: "« Tout homme est animal ; quelque chose de blanc n'est pas homme ». Le cygne est blanc, n'est pas homme et est animal ; la neige est blanche, n'est pas homme et n'est pas animal. Ces deux cas, pris *dans* le blanc, prouvent que rien ne suit." },
            { titre: "Deux particulières", t: "« Quelque blanc est animal ; quelque cheval est blanc ; donc tout cheval est animal » (vrai). « Quelque blanc est animal ; quelque pierre est blanche ; donc nulle pierre n'est animal » (vrai). Les contraires sont compatibles avec les mêmes prémisses : rien ne suit." },
          ],
        },
        {
          b: "ex",
          titre: "un exemple numérique",
          t: "Prémisses : « Quelque nombre premier est pair ; nul Γ n'est premier ». Avec Γ = multiple de 4 : la seconde prémisse est vraie, et « tout multiple de 4 est pair » est vraie. Avec Γ = entier impair composé : la seconde prémisse est vraie, et « nul entier impair n'est pair » est vraie. Deux conclusions contraires sont possibles : aucune ne suit nécessairement.",
        },
        {
          b: "rem",
          titre: "pourquoi ce chapitre prépare le suivant",
          t: "Le contre-modèle de l'exemple est l'application d'un diagramme : on dessine les régions vides et habitées. Les diagrammes de Venn font de la validité une affaire de dessin, sans règles à retenir. C'est le sujet du chapitre « Les diagrammes de Venn » ; la traduction en logique des prédicats (qui montre pourquoi la règle existentielle apparaît) est celle du chapitre « La syllogistique dans la logique moderne ».",
        },
      ],
    },
  ],
  exercices: ([
    { id: "r01", niveau: 1, notions: ["quinze-modes", "noms-modes"], type: "syllogisme", syllogisme: mk("AAA", 1, { S: "grec", P: "mortel", M: "homme" }), pointDeVue: bool, demande: ["validite", "nom"] },
    { id: "r02", niveau: 1, notions: ["quinze-modes", "noms-modes"], type: "syllogisme", syllogisme: mk("EAE", 1, CHIEN), pointDeVue: bool, demande: ["validite", "nom"] },
    { id: "r03", niveau: 1, notions: ["regle-moyen", "completude-regles"], type: "syllogisme", syllogisme: mk("AAA", 2, CHAT), pointDeVue: bool, demande: ["validite", "regle"] },
    {
      id: "r04",
      niveau: 1,
      notions: ["regle-qualite"],
      type: "qcm",
      question: "Que peut-on conclure de deux prémisses négatives ?",
      options: [
        { t: "Rien : de deux prémisses négatives, aucune conclusion ne suit.", juste: true, pourquoi: "Deux séparations (S de M, P de M) ne disent rien du rapport entre S et P." },
        { t: "Une conclusion négative.", pourquoi: "Même une conclusion négative n'est pas assurée : S et P peuvent se recouper ou non." },
        { t: "Une conclusion particulière négative.", pourquoi: "Aucune conclusion, ni universelle ni particulière, ne découle de deux prémisses négatives." },
      ],
    },
    {
      id: "r05",
      niveau: 1,
      notions: ["completude-regles", "procedure"],
      type: "vraifaux",
      affirmation: "Un syllogisme invalide a toujours une conclusion fausse.",
      juste: false,
      pourquoi: "Un syllogisme invalide peut avoir une conclusion vraie : « Aucun reptile n'est à fourrure ; aucun poisson n'est reptile ; donc aucun poisson n'est à fourrure » viole la règle des deux négatives, et pourtant sa conclusion est vraie.",
    },
    {
      id: "r06",
      niveau: 2,
      notions: ["noms-modes", "quinze-modes"],
      type: "syllogisme",
      syllogisme: mk("AII", 1, ELEVE),
      pointDeVue: bool,
      demande: ["validite", "nom"],
    },
    { id: "r07", niveau: 2, notions: ["noms-modes", "quinze-modes"], type: "syllogisme", syllogisme: mk("EIO", 1, ELEVE), pointDeVue: bool, demande: ["nom"] },
    { id: "r08", niveau: 2, notions: ["noms-modes", "quinze-modes"], type: "syllogisme", syllogisme: mk("EAE", 2, POETE), pointDeVue: bool, demande: ["validite", "nom"] },
    { id: "r09", niveau: 2, notions: ["regle-qualite"], type: "syllogisme", syllogisme: mk("EEE", 1, POETE), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r10", niveau: 2, notions: ["regle-qualite"], type: "syllogisme", syllogisme: mk("EAA", 1, CHIEN), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r11", niveau: 2, notions: ["regle-qualite", "regle-extremes"], type: "syllogisme", syllogisme: mk("AAE", 2, NAGEUR), pointDeVue: bool, demande: ["validite", "regle"] },
    {
      id: "r12",
      niveau: 2,
      notions: ["quinze-modes", "vingt-quatre-modes"],
      type: "nombre",
      question: "Combien de modes sont valides au point de vue booléen (parmi les 256 combinaisons de mode et de figure) ?",
      reponse: 15,
      pourquoi: "4 en figure 1, 4 en figure 2, 4 en figure 3 et 3 en figure 4 : 4 + 4 + 4 + 3 = 15.",
    },
    {
      id: "r13",
      niveau: 2,
      notions: ["vingt-quatre-modes", "regle-existentielle"],
      type: "nombre",
      question: "Combien de modes sont valides au point de vue traditionnel ?",
      reponse: 24,
      pourquoi: "Les 15 modes valides au booléen, plus 9 modes affaiblis dont la validité suppose qu'un terme n'est pas vide.",
    },
    {
      id: "r14",
      niveau: 2,
      notions: ["noms-modes"],
      type: "qcm",
      question: "Dans le vers traditionnel, quels sont les modes de la deuxième figure ?",
      options: [
        { t: "Cesare, Camestres, Festino, Baroco.", juste: true, pourquoi: "C'est la deuxième ligne du vers (« Cesare, Camestres, Festino, Baroco secundae »)." },
        { t: "Barbara, Celarent, Darii, Ferio.", pourquoi: "Ce sont les modes de la première figure." },
        { t: "Darapti, Disamis, Datisi, Felapton.", pourquoi: "Ce sont des modes de la troisième figure." },
      ],
    },
    {
      id: "r15",
      niveau: 3,
      notions: ["lire-nom", "noms-modes"],
      type: "qcm",
      question: "Que lit-on dans le nom « Festino » ?",
      options: [
        { t: "Mode EIO, figure 2, se ramène à Ferio (initiale F).", juste: true, pourquoi: "Les voyelles e, i, o donnent le mode ; le nom est dans la deuxième ligne du vers ; l'initiale F désigne Ferio." },
        { t: "Mode FIO, figure 2.", pourquoi: "Les voyelles du mode sont A, E, I, O ; F n'est pas une forme : c'est la lettre initiale qui désigne le mode cible." },
        { t: "Mode EIO, figure 1, se ramène à Festino.", pourquoi: "Festino appartient à la deuxième figure (« Cesare, Camestres, Festino, Baroco secundae »)." },
      ],
    },
    { id: "r16", niveau: 3, notions: ["quinze-modes", "noms-modes"], type: "syllogisme", syllogisme: mk("AOO", 2, { S: "animal", P: "chien", M: "mammifère" }), pointDeVue: bool, demande: ["validite", "nom"] },
    { id: "r17", niveau: 3, notions: ["quinze-modes", "noms-modes"], type: "syllogisme", syllogisme: mk("OAO", 3, { S: "vertébré", P: "terrestre", M: "mammifère" }), pointDeVue: bool, demande: ["validite", "nom"] },
    { id: "r18", niveau: 3, notions: ["regle-extremes", "completude-regles"], type: "syllogisme", syllogisme: mk("AEE", 1, { S: "chat", P: "mammifère", M: "chien" }), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r19", niveau: 3, notions: ["regle-extremes"], type: "syllogisme", syllogisme: mk("AAA", 4, { S: "vertébré", P: "chien", M: "mammifère" }), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r20", niveau: 3, notions: ["regle-moyen"], type: "syllogisme", syllogisme: mk("IAI", 2, FRUIT), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r21", niveau: 3, notions: ["regle-particulieres", "regle-moyen"], type: "syllogisme", syllogisme: mk("III", 1, ELEVE), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r22", niveau: 3, notions: ["regle-existentielle", "completude-regles"], type: "syllogisme", syllogisme: mk("AAI", 1, { S: "chien", P: "vertébré", M: "mammifère" }), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r23", niveau: 3, notions: ["regle-existentielle", "vingt-quatre-modes"], type: "syllogisme", syllogisme: mk("AAI", 1, { S: "chien", P: "vertébré", M: "mammifère" }), pointDeVue: trad, demande: ["validite", "nom"] },
    {
      id: "r24",
      niveau: 3,
      notions: ["regle-existentielle"],
      type: "qcm",
      question: "Pourquoi Barbari (« Tout M est P ; tout S est M ; donc quelque S est P ») est-il invalide au point de vue booléen ?",
      options: [
        { t: "Les universelles n'affirment l'existence d'aucun S ; la conclusion en affirme un : sophisme existentiel.", juste: true, pourquoi: "Si S est vide, les prémisses sont vraies et la conclusion fausse." },
        { t: "Le moyen terme n'est distribué dans aucune prémisse.", pourquoi: "Il est sujet de la majeure (A) : il est distribué. Le problème est l'existence." },
        { t: "Un terme est distribué dans la conclusion sans l'être dans les prémisses.", pourquoi: "La conclusion I ne distribue aucun terme." },
      ],
    },
    {
      id: "r25",
      niveau: 3,
      notions: ["regle-qualite"],
      type: "vraifaux",
      affirmation: "Si la conclusion d'un syllogisme est négative, l'une au moins de ses prémisses est négative.",
      juste: true,
      pourquoi: "Deux prémisses affirmatives ne peuvent que rapprocher des classes ; elles ne peuvent en séparer deux. C'est la règle de la conclusion négative.",
    },
    {
      id: "r26",
      niveau: 3,
      notions: ["regle-particulieres"],
      type: "vraifaux",
      affirmation: "De deux prémisses particulières, on peut tirer une conclusion particulière.",
      juste: false,
      pourquoi: "Deux particulières ne distribuent pas assez de termes : le moyen est mal distribué (II), ou bien la conclusion distribue un terme illicitement (IO ou OI), ou bien les deux prémisses sont négatives (OO). Aucune conclusion ne suit.",
    },
    {
      id: "r27",
      niveau: 4,
      notions: ["vingt-quatre-modes", "quinze-modes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces modes sont valides au point de vue traditionnel mais pas au booléen ?",
      options: [
        { t: "Barbari (AAI, figure 1)", juste: true, pourquoi: "Conclusion particulière de deux universelles : valide si S n'est pas vide." },
        { t: "Darapti (AAI, figure 3)", juste: true, pourquoi: "Valide si M n'est pas vide." },
        { t: "Barbara (AAA, figure 1)", pourquoi: "Valide inconditionnellement, aux deux points de vue." },
        { t: "Disamis (IAI, figure 3)", pourquoi: "Valide inconditionnellement." },
      ],
    },
    { id: "r28", niveau: 4, notions: ["vingt-quatre-modes", "regle-existentielle"], type: "syllogisme", syllogisme: mk("EAO", 3, { S: "vertébré", P: "reptile", M: "mammifère" }), pointDeVue: trad, demande: ["validite", "nom"] },
    { id: "r29", niveau: 4, notions: ["vingt-quatre-modes", "regle-existentielle"], type: "syllogisme", syllogisme: mk("EAO", 3, { S: "vertébré", P: "reptile", M: "mammifère" }), pointDeVue: bool, demande: ["validite", "regle"] },
    { id: "r30", niveau: 4, notions: ["vingt-quatre-modes", "noms-modes"], type: "syllogisme", syllogisme: mk("AAI", 4, { S: "animal", P: "chien", M: "mammifère" }), pointDeVue: trad, demande: ["nom"] },
    { id: "r31", niveau: 4, notions: ["noms-modes", "quinze-modes"], type: "syllogisme", syllogisme: mk("AEE", 4, { S: "chien", P: "chat", M: "félin" }), pointDeVue: bool, demande: ["validite", "nom"] },
    {
      id: "r32",
      niveau: 4,
      notions: ["lire-nom"],
      type: "qcm",
      question: "Que dit l'initiale D de « Darapti » ?",
      options: [
        { t: "Qu'il se ramène à Darii, mode de la première figure.", juste: true, pourquoi: "Les initiales B, C, D, F désignent Barbara, Celarent, Darii, Ferio : le mode parfait visé par la réduction." },
        { t: "Qu'il est de la figure D (la quatrième).", pourquoi: "La figure se lit à la place du nom dans le vers (Darapti est dans la troisième) ; l'initiale n'indique pas de figure." },
        { t: "Que sa conclusion est de forme D.", pourquoi: "Il n'y a pas de forme D ; la conclusion de Darapti est I." },
      ],
    },
    {
      id: "r33",
      niveau: 4,
      notions: ["lire-nom", "regle-existentielle"],
      type: "qcm",
      question: "Quel terme faut-il supposer non vide pour que Darapti (« Tout M est P ; tout M est S ; donc quelque S est P ») soit valide ?",
      options: [
        { t: "Le moyen terme M.", juste: true, pourquoi: "S'il existe un M, il est dans P et dans S : cet individu est un S qui est P." },
        { t: "Le terme S.", pourquoi: "Savoir qu'il y a des S ne donne pas un S qui soit P." },
        { t: "Aucun : Darapti est valide en logique moderne.", pourquoi: "Si M est vide, les deux prémisses sont vraies, et la conclusion peut être fausse." },
      ],
    },
    {
      id: "r34",
      niveau: 4,
      notions: ["completude-regles", "regle-particulieres"],
      type: "syllogisme",
      syllogisme: mk("AIA", 1, ELEVE),
      pointDeVue: bool,
      demande: ["validite", "regle"],
      consigne: "Une prémisse est particulière et la conclusion universelle.",
    },
    {
      id: "r35",
      niveau: 4,
      notions: ["procedure", "completude-regles"],
      type: "qcm",
      question: "Un syllogisme respecte la règle du moyen distribué et celles des termes distribués dans la conclusion, mais a deux prémisses négatives. Quel est son statut ?",
      options: [
        { t: "Invalide : la règle des deux négatives suffit à l'écarter.", juste: true, pourquoi: "Chaque règle est une condition nécessaire ; en violer une seule suffit." },
        { t: "Valide : les règles principales sont satisfaites.", pourquoi: "Une règle de plus est violée : toutes doivent être respectées." },
        { t: "On ne peut pas conclure sans diagramme de Venn.", pourquoi: "Les règles suffisent : la violation d'une seule rend le syllogisme invalide." },
      ],
    },
    {
      id: "r36",
      niveau: 5,
      notions: ["regle-existentielle", "completude-regles"],
      type: "validite",
      premisses: ["∀x(Mammifere(x) → Vertebre(x))", "∀x(Chien(x) → Mammifere(x))"],
      conclusion: "∃x(Chien(x) ∧ Vertebre(x))",
      consigne: "Barbari en logique des prédicats : valide ou non ?",
    },
    {
      id: "r37",
      niveau: 5,
      notions: ["regle-existentielle", "vingt-quatre-modes"],
      type: "validite",
      premisses: ["∃x Chien(x)", "∀x(Mammifere(x) → Vertebre(x))", "∀x(Chien(x) → Mammifere(x))"],
      conclusion: "∃x(Chien(x) ∧ Vertebre(x))",
      consigne: "On ajoute la prémisse d'existence : Barbari devient valide.",
    },
    {
      id: "r38",
      niveau: 5,
      notions: ["vingt-quatre-modes", "quinze-modes"],
      type: "nombre",
      question: "Parmi les 9 modes affaiblis, combien sont obtenus en affaiblissant la conclusion d'un mode universel de la même figure (Barbari, Celaront, Cesaro, Camestros, Calemos) ?",
      reponse: 5,
      pourquoi: "Barbari vient de Barbara, Celaront de Celarent, Cesaro de Cesare, Camestros de Camestres, Calemos de Camenes (ou Calemes). Les quatre autres (Darapti, Felapton, Bramantip, Fesapo) ne sont pas des affaiblissements d'un mode valide de leur figure.",
    },
    {
      id: "r39",
      niveau: 5,
      notions: ["noms-modes", "lire-nom"],
      type: "vraifaux",
      affirmation: "Les neuf modes affaiblis sont tous valides au point de vue traditionnel, mais aucun ne l'est au point de vue booléen.",
      juste: true,
      pourquoi: "Ils ont tous une conclusion particulière tirée de deux universelles : la règle existentielle les écarte au booléen, mais le traditionnel (qui suppose les termes non vides) les admet.",
    },
    { id: "r40", niveau: 5, notions: ["vingt-quatre-modes", "regle-existentielle"], type: "syllogisme", syllogisme: mk("AEO", 4, { S: "chien", P: "chat", M: "félin" }), pointDeVue: trad, demande: ["validite", "nom"] },
    { id: "r41", niveau: 5, notions: ["vingt-quatre-modes", "regle-existentielle"], type: "syllogisme", syllogisme: mk("AEO", 4, { S: "chien", P: "chat", M: "félin" }), pointDeVue: bool, demande: ["validite", "regle"] },
    {
      id: "r42",
      niveau: 2,
      notions: ["contre-exemple-termes"],
      type: "qcm",
      question: "Tout chat est mammifère ; nul chien n'est chat. Que peut-on conclure sur les chiens et les mammifères ?",
      options: [
        { t: "Rien : aucune conclusion ne suit nécessairement.", juste: true, pourquoi: "Avec (mammifère, chat, chien), tout chien est mammifère (A vraie) ; avec (mammifère, chat, table), nulle table n'est mammifère (E vraie). Deux conclusions contraires sont compatibles avec les mêmes prémisses." },
        { t: "Aucun chien n'est mammifère.", pourquoi: "Faux : les chiens sont des mammifères, et les prémisses sont vraies." },
        { t: "Tout chien est mammifère.", pourquoi: "Vrai en fait, mais cela ne suit pas des prémisses : avec (mammifère, chat, table), les mêmes prémisses vont avec la conclusion contraire." },
      ],
    },
    {
      id: "r43",
      niveau: 3,
      notions: ["contre-exemple-termes"],
      type: "qcm",
      question: "Prémisses : « Quelque nombre premier est pair ; nul Γ n'est premier ». On essaie Γ = multiple de 4, puis Γ = entier impair composé. Que montre ce choix ?",
      options: [
        { t: "Les deux fois la seconde prémisse est vraie ; « tout Γ est pair » est vraie dans le premier cas, « nul Γ n'est pair » dans le second : aucune conclusion n'est valide pour ces formes de prémisses.", juste: true, pourquoi: "Aucun multiple de 4 n'est premier et tous sont pairs ; aucun impair composé n'est premier et aucun n'est pair. Deux conclusions contraires sont possibles." },
        { t: "Que « tout Γ est pair » suit des prémisses.", pourquoi: "Elle est vraie dans un cas, mais fausse dans l'autre : une conclusion qui suit doit être vraie dans tous les cas où les prémisses le sont." },
        { t: "Que les prémisses sont fausses.", pourquoi: "« Quelque nombre premier est pair » est vraie (2) et la seconde prémisse est vraie dans les deux cas." },
      ],
    },
    {
      id: "r44",
      niveau: 3,
      notions: ["tamis-port-royal"],
      type: "nombre",
      question: "Parmi les 64 triplets de propositions (majeure, mineure, conclusion), combien ont leurs deux prémisses négatives, ou leurs deux prémisses particulières ?",
      reponse: 28,
      pourquoi: "Deux prémisses négatives (E ou O) : 2 × 2 = 4 couples, 4 conclusions, soit 16 triplets. Deux prémisses particulières (I ou O) : 16 triplets. Les couples dont les deux prémisses sont O sont comptés deux fois : 4 triplets. 16 + 16 − 4 = 28.",
    },
    {
      id: "r45",
      niveau: 4,
      notions: ["contre-exemple-termes"],
      type: "syllogisme",
      syllogisme: sy(c("I", "blanc", "animal"), c("I", "cheval", "blanc"), c("A", "cheval", "animal")),
      pointDeVue: trad,
      demande: ["validite", "regle"],
    },
    {
      id: "r46",
      niveau: 4,
      notions: ["tamis-port-royal"],
      type: "nombre",
      question: "Après le tamis de Port-Royal (deux négatives, deux particulières, conclusion plus forte que la plus faible prémisse, conclusion négative de deux affirmatives, AEO et IEO), combien de triplets restent-ils ?",
      reponse: 10,
      pourquoi: "64 − 28 − 20 − 4 − 2 = 10 : AAA, AII, AAI, IAI, EAE, AEE, EAO, AOO, OAO, EIO.",
    },
    {
      id: "r47",
      niveau: 4,
      notions: ["tamis-port-royal", "noms-modes"],
      type: "qcm",
      question: "Port-Royal compte 4 + 4 + 6 + 5 = 19 modes. Lesquels de ces modes n'en font PAS partie ?",
      options: [
        { t: "Barbari, Celaront, Cesaro, Camestros et Calemos.", juste: true, pourquoi: "Ce sont cinq modes affaiblis dont la conclusion particulière est déjà dans la conclusion universelle d'un autre mode de la même figure." },
        { t: "Darapti, Felapton, Bramantip et Fesapo.", pourquoi: "Port-Royal les compte : ce sont les quatre modes affaiblis qu'il garde, à côté des 15 modes valides au booléen." },
        { t: "Baroco et Bocardo.", pourquoi: "Ils sont valides sans condition d'existence ; Port-Royal les compte." },
      ],
    },
    {
      id: "r48",
      niveau: 5,
      notions: ["contre-exemple-termes"],
      type: "qcm",
      question: "Aristote réfute « Tout homme est animal ; quelque chose de blanc n'est pas homme ; donc… » en isolant deux cas contenus dans le blanc. Lesquels et pourquoi ?",
      options: [
        { t: "Le cygne (blanc, non homme, animal) et la neige (blanche, non homme, non animal) : les deux conclusions contraires sont compatibles avec les prémisses.", juste: true, pourquoi: "Les deux cas vérifient les mêmes prémisses, mais l'un donne « est animal » et l'autre « n'est pas animal » : rien ne suit." },
        { t: "Deux hommes blancs, pour montrer que l'universelle est vraie.", pourquoi: "Les hommes ne vérifient pas la seconde prémisse (le blanc qui n'est pas homme)." },
        { t: "Un seul cas, la neige, qui contredit la conclusion.", pourquoi: "Un seul cas ne suffit pas : il faut deux cas aux conclusions contraires pour établir qu'aucune ne suit." },
      ],
    },
    {
      id: "r49",
      niveau: 5,
      notions: ["tamis-port-royal", "completude-regles"],
      type: "vraifaux",
      affirmation: "Parmi les 64 triplets, AEO est écarté par Port-Royal parce qu'il n'est valide dans aucune figure.",
      juste: false,
      pourquoi: "AEO est valide en deuxième figure (Camestros) et en quatrième (Calemos) au point de vue traditionnel. Port-Royal l'écarte parce que ses deux seuls modes sont des modes affaiblis qu'il ne compte pas. C'est IEO qui n'est valide dans aucune figure.",
    },
    {
      id: "r50",
      niveau: 3,
      notions: ["lire-nom", "noms-modes"],
      type: "qcm",
      question: "Dans le nom DA-RI-I, que code chaque syllabe ?",
      options: [
        { t: "Sa voyelle donne la forme d'une proposition : A pour la majeure, I pour la mineure, I pour la conclusion.", juste: true, pourquoi: "Darii est le mode AII de la première figure : « Tout M est P ; quelque S est M ; donc quelque S est P »." },
        { t: "La figure du syllogisme.", pourquoi: "La figure se lit au vers mnémotechnique, non aux syllabes." },
        { t: "Le nombre de termes de la proposition.", pourquoi: "Un syllogisme a toujours trois termes ; les syllabes codent les propositions." },
      ],
    },
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
