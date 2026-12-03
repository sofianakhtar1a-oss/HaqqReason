import type { Cours } from "../types";

/** Grammaire arabe, paliers B1 et B2 : l'explication en français de chaque leçon. */
export const COURS: Record<string, Cours> = {
  "ar-trois-cas": {
    regle:
      "En arabe, la dernière voyelle d'un nom change selon sa fonction dans la phrase : c'est l'iʿrāb (الْإِعْرَابُ). Il y a trois cas. Le nominatif (رَفْعٌ) est le cas du sujet : signe damma. L'accusatif (نَصْبٌ) est le cas du complément d'objet : signe fatha. Le génitif (جَرٌّ) est le cas du nom qui suit une préposition (فِي, مِنْ, إِلَى, عَلَى, عَنْ, بِـ, لِـ) ou un autre nom en annexion : signe kasra. Le nom indéfini double ces signes en tanwîn : ـٌ, ـً, ـٍ. Le duel et le pluriel masculin sain changent de lettre, pas de voyelle : ـَانِ / ـَيْنِ et ـُونَ / ـِينَ.",
    forme: [
      { nom: "Singulier défini", modele: "الْـ + nom + ـُ (nominatif) · ـَ (accusatif) · ـِ (génitif)", exemple: "[s:الْوَلَ][t:دُ] · [c:الْوَلَ][t:دَ] · [n:الْوَلَ][t:دِ]" },
      { nom: "Singulier indéfini", modele: "nom + tanwîn : ـٌ · ـً · ـٍ", exemple: "[s:كِتَا][t:بٌ] · [c:كِتَا][t:بًا] · [n:كِتَا][t:بٍ]" },
      { nom: "Duel", modele: "nom + ـَانِ (nominatif) · ـَيْنِ (accusatif, génitif)", exemple: "[s:الْوَلَدَ][t:انِ] · [c:الْوَلَدَ][t:يْنِ]" },
      { nom: "Pluriel masculin sain", modele: "nom + ـُونَ (nominatif) · ـِينَ (accusatif, génitif)", exemple: "[s:الْمُعَلِّمُ][t:ونَ] · [c:الْمُعَلِّمِ][t:ينَ]" },
      { nom: "Pluriel féminin sain", modele: "nom + ـَاتُ (nominatif) · ـَاتِ (accusatif, génitif)", exemple: "[s:الْمُعَلِّمَ][t:اتُ] · [c:الْمُعَلِّمَ][t:اتِ]" },
    ],
    usages: [
      { quand: "Le sujet : nominatif", en: "[v:جَاءَ] [s:الطَّالِ][t:بُ].", fr: "L'étudiant est venu." },
      { quand: "L'objet direct : accusatif", en: "[v:قَرَأَ] [s:الطَّالِبُ] [c:الْكِتَا][t:بَ].", fr: "L'étudiant a lu le livre (الْكِتَابَ est à l'accusatif)." },
      { quand: "Après une préposition : génitif", en: "[v:جَلَسْتُ] [k:فِي] [n:الْحَدِيقَ][t:ةِ].", fr: "Je me suis assis dans le jardin." },
      { quand: "Le pluriel de personnes", en: "[v:سَلَّمْتُ] [k:عَلَى] [n:الْمُعَلِّمِ][t:ينَ].", fr: "J'ai salué les enseignants." },
    ],
    francais:
      "Le français marque la fonction par la place du mot (« le chien mord l'homme » n'est pas « l'homme mord le chien ») ou par des pronoms (je, me, lui). L'arabe peut laisser le mot à n'importe quelle place, parce que sa fin dit son rôle. Pour un francophone, c'est comme le « il / le / lui » des pronoms, étendu à tous les noms.",
    pieges: [
      { faux: "رَأَيْتُ [x:الْمُعَلِّمُونَ].", juste: "رَأَيْتُ [c:الْمُعَلِّمِ][t:ينَ].", pourquoi: "Le complément d'objet est à l'accusatif : le pluriel masculin prend ـِينَ, pas ـُونَ." },
      { faux: "فِي [x:الْبَيْتُ].", juste: "فِي [n:الْبَيْ][t:تِ].", pourquoi: "Après une préposition, le nom est au génitif : kasra." },
      { faux: "جَاءَ [x:الْوَلَدَ].", juste: "جَاءَ [s:الْوَلَ][t:دُ].", pourquoi: "Le sujet est au nominatif : damma, jamais fatha." },
    ],
    retenir: "Sujet : damma ; objet : fatha ; après une préposition : kasra ; au duel et au pluriel masculin, c'est la lettre qui change.",
  },

  "ar-phrase-verbale": {
    regle:
      "La phrase verbale commence par le verbe (فِعْلٌ), suivi du sujet (فَاعِلٌ) au nominatif, puis du complément d'objet (مَفْعُولٌ بِهِ) à l'accusatif : كَتَبَ الْوَلَدُ الدَّرْسَ. Le verbe qui précède son sujet reste au singulier, que le sujet soit un duel ou un pluriel ; il s'accorde seulement en genre avec lui : كَتَبَ الطُّلَّابُ, كَتَبَتِ الطَّالِبَاتُ. Si le sujet passe devant, la phrase devient nominale et le verbe s'accorde en genre et en nombre : الطُّلَّابُ كَتَبُوا.",
    forme: [
      { nom: "Sujet masculin", modele: "verbe (3ᵉ masc. sing.) + sujet nominatif + objet accusatif", exemple: "[v:كَتَبَ] [s:الْوَلَدُ] [c:الدَّرْسَ]" },
      { nom: "Sujet féminin", modele: "verbe + ـَتْ (kasra devant الْ) + sujet + objet", exemple: "[v:كَتَبَتِ] [s:الْبِنْتُ] [c:الرِّسَالَةَ]" },
      { nom: "Sujet pluriel", modele: "verbe au singulier + sujet pluriel", exemple: "[v:قَرَأَ] [s:الطُّلَّابُ] [c:الْكِتَابَ]" },
    ],
    usages: [
      { quand: "Une action simple", en: "[v:فَتَحَ] [s:الْأُسْتَاذُ] [c:الْبَابَ].", fr: "Le professeur a ouvert la porte." },
      { quand: "Un sujet féminin", en: "[v:كَتَبَتِ] [s:الطَّالِبَةُ] [c:الْوَاجِبَ].", fr: "L'étudiante a écrit le devoir." },
      { quand: "Un sujet pluriel après le verbe", en: "[v:ذَهَبَ] [s:الْأَوْلَادُ] إِلَى الْمَسْجِدِ.", fr: "Les garçons sont allés à la mosquée." },
      { quand: "Le sujet devant : accord complet", en: "[s:الْأَوْلَادُ] [v:ذَهَبُوا] إِلَى الْمَسْجِدِ.", fr: "Les garçons, ils sont allés à la mosquée." },
    ],
    francais:
      "En français, le verbe s'accorde toujours avec son sujet : « les élèves écrivent ». En arabe, un verbe placé avant son sujet pluriel reste au singulier : كَتَبَ الطُّلَّابُ, littéralement « il a écrit les élèves ». L'ordre sujet-verbe existe (c'est la phrase nominale), mais l'ordre verbe-sujet est le plus naturel.",
    pieges: [
      { faux: "[x:كَتَبُوا] الطُّلَّابُ الدَّرْسَ.", juste: "[v:كَتَبَ] [s:الطُّلَّابُ] [c:الدَّرْسَ].", pourquoi: "Le verbe devant son sujet pluriel reste au singulier." },
      { faux: "[x:كَتَبَ] الْبِنْتُ الرِّسَالَةَ.", juste: "[v:كَتَبَتِ] [s:الْبِنْتُ] [c:الرِّسَالَةَ].", pourquoi: "Le genre doit s'accorder : sujet féminin, verbe féminin." },
      { faux: "كَتَبَ الْوَلَدُ [x:الدَّرْسُ].", juste: "كَتَبَ الْوَلَدُ [c:الدَّرْسَ].", pourquoi: "L'objet direct est à l'accusatif, jamais à la damma." },
    ],
    retenir: "Verbe d'abord, au singulier ; sujet à la damma ; objet à la fatha.",
  },

  "ar-relatifs": {
    regle:
      "Les pronoms relatifs (الْأَسْمَاءُ الْمَوْصُولَةُ) relient une petite phrase à un nom défini. Ils s'accordent avec lui : الَّذِي (masculin singulier), الَّتِي (féminin singulier), اللَّذَانِ / اللَّذَيْنِ (duel masculin), اللَّتَانِ / اللَّتَيْنِ (duel féminin), الَّذِينَ (pluriel masculin de personnes), اللَّاتِي (pluriel féminin de personnes). Un pluriel de choses se met au féminin singulier : الَّتِي. Sans nom devant, on emploie مَنْ pour une personne et مَا pour une chose. Si le nom remplacé est le complément de la petite phrase, un pronom de rappel (عَائِدٌ) le reprend : الْكِتَابُ الَّذِي قَرَأْتُهُ.",
    forme: [
      { nom: "Singulier", modele: "الَّذِي (masc.) · الَّتِي (fém.)", exemple: "الرَّجُلُ [a:الَّذِي] · الْبِنْتُ [a:الَّتِي]" },
      { nom: "Duel (nominatif)", modele: "اللَّذَانِ · اللَّتَانِ (accusatif, génitif : اللَّذَيْنِ · اللَّتَيْنِ)", exemple: "[a:اللَّذَانِ] · [a:اللَّتَانِ]" },
      { nom: "Pluriel de personnes", modele: "الَّذِينَ (masc.) · اللَّاتِي (fém.)", exemple: "[a:الَّذِينَ] · [a:اللَّاتِي]" },
      { nom: "Sans nom devant", modele: "مَنْ (personne) · مَا (chose)", exemple: "[a:مَنْ] جَاءَ · [a:مَا] قُلْتَ" },
    ],
    usages: [
      { quand: "Le relatif est sujet : pas de rappel", en: "الرَّجُلُ [a:الَّذِي] سَافَرَ هُنَا.", fr: "L'homme qui a voyagé est ici." },
      { quand: "Le relatif est objet : on garde le rappel", en: "الْكِتَابُ [a:الَّذِي] قَرَأْتُ[o:هُ].", fr: "Le livre que j'ai lu." },
      { quand: "Rappel avec une préposition", en: "الْبَيْتُ [a:الَّذِي] سَكَنْتُ [o:فِيهِ].", fr: "La maison dans laquelle j'ai habité." },
      { quand: "Le pluriel de choses", en: "الْكُتُبُ [a:الَّتِي] اِشْتَرَيْتُ[o:هَا].", fr: "Les livres que j'ai achetés." },
    ],
    francais:
      "Le français a « qui », « que », « dont », « où », qui changent selon la fonction. L'arabe, lui, s'accorde en genre et en nombre avec le nom, et utilise le même relatif quelle que soit la fonction ; pour dire « que » (objet), il garde le pronom de rappel : « le livre que je l'ai lu ». Autre différence : le relatif n'existe qu'après un nom défini.",
    pieges: [
      { faux: "الْكِتَابُ الَّذِي [x:قَرَأْتُ].", juste: "الْكِتَابُ الَّذِي [o:قَرَأْتُهُ].", pourquoi: "Quand le nom relié est l'objet, on garde le pronom de rappel (seul un style soutenu l'omet parfois ; après une préposition, il est toujours obligatoire)." },
      { faux: "الْبِنْتُ [x:الَّذِي] جَاءَتْ.", juste: "الْبِنْتُ [a:الَّتِي] جَاءَتْ.", pourquoi: "Le relatif s'accorde avec le nom : féminin singulier." },
      { faux: "كِتَابٌ [x:الَّذِي] قَرَأْتُهُ.", juste: "كِتَابٌ قَرَأْتُهُ.", pourquoi: "Après un nom indéfini, on n'emploie pas de relatif." },
    ],
    retenir: "Relatif accordé avec le nom défini ; rappel à garder s'il est complément (obligatoire après une préposition) ; مَنْ pour une personne, مَا pour une chose.",
  },

  "ar-kana-soeurs": {
    regle:
      "كَانَ et ses sœurs (كَانَ وَأَخَوَاتُهَا) sont des verbes qui entrent dans une phrase nominale sans lui donner d'action : ils indiquent le temps ou l'état. كَانَ (être, dans le passé), أَصْبَحَ (devenir, au matin), صَارَ (devenir), لَيْسَ (ne pas être), ظَلَّ (rester), مَا زَالَ (être encore). Le sujet (اِسْمُ كَانَ) reste au nominatif ; l'attribut (خَبَرُ كَانَ) passe à l'accusatif : كَانَ الْجَوُّ جَمِيلًا. Ces verbes se conjuguent et s'accordent avec leur sujet en genre.",
    forme: [
      { nom: "Phrase de départ", modele: "sujet nominatif + attribut nominatif", exemple: "[s:الْجَوُّ] [j:جَمِيلٌ]" },
      { nom: "Avec كَانَ", modele: "كَانَ + sujet nominatif + attribut accusatif", exemple: "[a:كَانَ] [s:الْجَوُّ] [j:جَمِيلًا]" },
      { nom: "Sujet féminin", modele: "كَانَتْ + sujet + attribut féminin accusatif", exemple: "[a:كَانَتِ] [s:الْمَدِينَةُ] [j:هَادِئَةً]" },
    ],
    usages: [
      { quand: "Un état passé : كَانَ", en: "[a:كَانَ] [s:الْمَاءُ] [j:بَارِدًا].", fr: "L'eau était froide." },
      { quand: "Un changement : صَارَ, أَصْبَحَ", en: "[a:صَارَ] [s:الْجَوُّ] [j:حَارًّا].", fr: "Le temps est devenu chaud." },
      { quand: "La négation : لَيْسَ", en: "[a:لَيْسَ] [s:الدَّرْسُ] [j:صَعْبًا].", fr: "La leçon n'est pas difficile." },
      { quand: "La durée : ظَلَّ, مَا زَالَ", en: "[a:مَا زَالَ] [s:الْبَابُ] [j:مُغْلَقًا].", fr: "La porte est toujours fermée." },
    ],
    francais:
      "Le français emploie « être » sans changement de cas, ni pour le sujet ni pour l'attribut. L'arabe ne met pas de verbe « être » au présent (الْجَوُّ جَمِيلٌ), mais dès qu'on dit « était », « devient », « n'est pas », l'attribut passe à l'accusatif. Les sœurs de كَانَ couvrent ce que le français dit par « devenir », « rester », « ne pas être », « être encore ».",
    pieges: [
      { faux: "كَانَ الْجَوُّ [x:جَمِيلٌ].", juste: "كَانَ الْجَوُّ [j:جَمِيلًا].", pourquoi: "L'attribut de كَانَ est à l'accusatif." },
      { faux: "كَانَ [x:الْجَوَّ] جَمِيلًا.", juste: "كَانَ [s:الْجَوُّ] جَمِيلًا.", pourquoi: "Le sujet de كَانَ reste au nominatif." },
      { faux: "[x:كَانَ] الْمَدِينَةُ هَادِئَةً.", juste: "[a:كَانَتِ] الْمَدِينَةُ هَادِئَةً.", pourquoi: "Le verbe s'accorde en genre avec le sujet féminin." },
    ],
    retenir: "Après كَانَ et ses sœurs : sujet à la damma, attribut à la fatha.",
  },

  "ar-inna-soeurs": {
    regle:
      "إِنَّ et ses sœurs (إِنَّ وَأَخَوَاتُهَا) sont des particules qui s'ajoutent à une phrase nominale : إِنَّ (en vérité), أَنَّ (que), لٰكِنَّ (mais), كَأَنَّ (comme si), لَيْتَ (si seulement), لَعَلَّ (peut-être). Elles mettent le sujet (اِسْمُ إِنَّ) à l'accusatif et laissent l'attribut (خَبَرُ إِنَّ) au nominatif : إِنَّ الْعِلْمَ نَافِعٌ. Si le sujet est un pronom, il se colle à la particule : إِنَّهُ, لَيْتَنِي, لَعَلَّكَ.",
    forme: [
      { nom: "Avec un nom", modele: "particule + sujet accusatif + attribut nominatif", exemple: "[a:إِنَّ] [s:الْعِلْمَ] [j:نَافِعٌ]" },
      { nom: "Avec un pronom", modele: "particule + pronom collé + attribut nominatif", exemple: "[a:إِنَّ][o:هُ] [j:كَرِيمٌ]" },
      { nom: "Pour dire « que »", modele: "verbe + أَنَّ + sujet accusatif + attribut", exemple: "عَلِمْتُ [a:أَنَّ] [s:الْوَقْتَ] [j:قَصِيرٌ]" },
    ],
    usages: [
      { quand: "Renforcer une affirmation : إِنَّ", en: "[a:إِنَّ] [s:الصِّدْقَ] [j:طَرِيقُ] النَّجَاةِ.", fr: "En vérité, la sincérité est le chemin du salut." },
      { quand: "S'opposer : لٰكِنَّ", en: "الْبَيْتُ صَغِيرٌ، [a:لٰكِنَّ] [s:الْحَدِيقَةَ] [j:وَاسِعَةٌ].", fr: "La maison est petite, mais le jardin est vaste." },
      { quand: "Comparer : كَأَنَّ", en: "[a:كَأَنَّ] [s:الْقَمَرَ] [j:مِصْبَاحٌ].", fr: "On dirait que la lune est une lampe." },
      { quand: "Souhaiter ou espérer : لَيْتَ, لَعَلَّ", en: "[a:لَيْتَ] [s:الصَّيْفَ] [j:طَوِيلٌ]. [a:لَعَلَّ] [s:الْغَدَ] [j:أَفْضَلُ].", fr: "Si seulement l'été était long. Peut-être que demain sera meilleur." },
    ],
    francais:
      "Le français a des conjonctions (« que », « mais », « comme si »), mais elles ne modifient pas la forme des noms. En arabe, ces particules en ـَّ (et لَيْتَ, لَعَلَّ) « attirent » le sujet à l'accusatif : c'est le miroir de كَانَ, qui, lui, déplace l'attribut. Le français « que » après un verbe se dit أَنَّ, mais attention : après « dire », on emploie إِنَّ (au début d'une citation).",
    pieges: [
      { faux: "إِنَّ [x:الْعِلْمُ] نَافِعٌ.", juste: "إِنَّ [s:الْعِلْمَ] نَافِعٌ.", pourquoi: "Le sujet suit إِنَّ : il est à l'accusatif." },
      { faux: "إِنَّ الْعِلْمَ [x:نَافِعًا].", juste: "إِنَّ الْعِلْمَ [j:نَافِعٌ].", pourquoi: "L'attribut reste au nominatif." },
      { faux: "[x:إِنَّ هُوَ] كَرِيمٌ.", juste: "[a:إِنَّ][o:هُ] كَرِيمٌ.", pourquoi: "Le pronom sujet se colle à la particule : إِنَّهُ." },
    ],
    retenir: "Après إِنَّ et ses sœurs : sujet à la fatha, attribut à la damma.",
  },

  "ar-nombres": {
    regle:
      "Les nombres ont des règles qui changent avec la taille. 1 et 2 sont des adjectifs qui s'accordent avec le nom : كِتَابٌ وَاحِدٌ, سَيَّارَةٌ وَاحِدَةٌ. De 3 à 10, le nombre est inversé par rapport au compté : un compté masculin donne un nombre en ـَة (ثَلَاثَةُ رِجَالٍ), un compté féminin un nombre sans ـَة (ثَلَاثُ بَنَاتٍ) ; le compté est un pluriel au génitif. De 11 à 99, le compté est un singulier à l'accusatif (تَمْيِيزٌ) ; 11 et 12 s'accordent, de 13 à 19 l'unité est inversée et le dix s'accorde ; les dizaines (عِشْرُونَ, ثَلَاثُونَ…) ne changent pas de genre. À partir de 100, le compté est un singulier au génitif : مِائَةُ كِتَابٍ, أَلْفُ رَجُلٍ.",
    forme: [
      { nom: "De 3 à 10", modele: "nombre inversé + pluriel au génitif", exemple: "[a:ثَلَاثَةُ] [n:رِجَالٍ] · [a:ثَلَاثُ] [n:نِسَاءٍ]" },
      { nom: "De 11 à 19", modele: "unité + dix (13-19 : unité inversée, dix accordé) + singulier accusatif", exemple: "[a:أَحَدَ عَشَرَ] [n:كِتَابًا] · [a:ثَلَاثَ عَشْرَةَ] [n:بِنْتًا]" },
      { nom: "De 20 à 99", modele: "unité + وَ + dizaine + singulier accusatif", exemple: "[a:خَمْسَةٌ] وَ[a:عِشْرُونَ] [n:طَالِبًا]" },
      { nom: "100, 1000", modele: "مِائَةٌ / أَلْفٌ + singulier génitif", exemple: "[a:مِائَةُ] [n:كِتَابٍ] · [a:أَلْفُ] [n:رَجُلٍ]" },
    ],
    usages: [
      { quand: "Compter des personnes masculines", en: "جَاءَ [a:أَرْبَعَةُ] [n:طُلَّابٍ].", fr: "Quatre élèves sont venus." },
      { quand: "Compter des personnes féminines", en: "جَاءَتْ [a:أَرْبَعُ] [n:طَالِبَاتٍ].", fr: "Quatre étudiantes sont venues." },
      { quand: "Un nombre de 11 à 99", en: "اِشْتَرَيْتُ [a:ثَلَاثِينَ] [n:قَلَمًا].", fr: "J'ai acheté trente stylos." },
      { quand: "Cent ou mille", en: "فِي الْمَدِينَةِ [a:أَلْفُ] [n:بَيْتٍ].", fr: "Il y a mille maisons dans la ville." },
    ],
    francais:
      "Le français accorde peu les nombres : « trois filles », « trois garçons ». L'arabe accorde les nombres 1 et 2 comme des adjectifs, mais inverse l'accord de 3 à 10, et change la forme du compté selon la taille (pluriel, puis singulier). Les premières semaines, on se trompe : c'est normal, il faut apprendre ces règles par cœur.",
    pieges: [
      { faux: "[x:ثَلَاثُ] رِجَالٍ", juste: "[a:ثَلَاثَةُ] [n:رِجَالٍ]", pourquoi: "Compté masculin : le nombre prend ـَة (inversion)." },
      { faux: "عِنْدِي عِشْرُونَ [x:كُتُبٍ].", juste: "عِنْدِي عِشْرُونَ [n:كِتَابًا].", pourquoi: "Après 20, le compté est un singulier à l'accusatif." },
      { faux: "ثَلَاثَةُ [x:رَجُلٍ]", juste: "ثَلَاثَةُ [n:رِجَالٍ]", pourquoi: "De 3 à 10, le compté est un pluriel au génitif." },
    ],
    retenir: "De 3 à 10 : nombre inversé et pluriel au génitif ; de 11 à 99 : singulier accusatif ; à partir de 100 : singulier génitif.",
  },

  "ar-hal": {
    regle:
      "Le حَالٌ (complément d'état) décrit dans quel état se trouve quelqu'un, ou quelque chose, au moment de l'action. Il répond à « comment ? » ou « dans quel état ? ». C'est le plus souvent un adjectif ou un participe, indéfini, à l'accusatif (tanwîn fatha), qui s'accorde en genre et en nombre avec le nom qu'il décrit (صَاحِبُ الْحَالِ) : جَاءَ الْوَلَدُ ضَاحِكًا, جَاءَتِ الْبِنْتُ ضَاحِكَةً, جَاءَ الطُّلَّابُ ضَاحِكِينَ. Il peut aussi être un verbe au présent (جَاءَ يَرْكُضُ) ou une phrase introduite par وَ (وَالشَّمْسُ طَالِعَةٌ).",
    forme: [
      { nom: "Le حَالٌ simple", modele: "verbe + sujet + participe indéfini accusatif", exemple: "[v:جَاءَ] [s:الْوَلَدُ] [j:ضَاحِكًا]" },
      { nom: "Au féminin et au pluriel", modele: "ـَةً (féminin) · ـَانِ / ـَيْنِ (duel) · ـِينَ (pluriel masculin)", exemple: "[j:ضَاحِكَةً] · [j:ضَاحِكِينَ]" },
      { nom: "Un verbe ou une phrase", modele: "verbe au présent, ou وَ + phrase nominale", exemple: "[v:جَاءَ] الرَّجُلُ [j:يَرْكُضُ]" },
    ],
    usages: [
      { quand: "L'état du sujet", en: "[v:رَجَعَ] الطَّالِبُ [j:مَسْرُورًا].", fr: "L'étudiant est rentré content." },
      { quand: "L'état de l'objet", en: "[v:رَأَيْتُ] الرَّجُلَ [j:نَائِمًا].", fr: "J'ai vu l'homme endormi." },
      { quand: "Un état au féminin", en: "[v:دَخَلَتِ] الْمُعَلِّمَةُ [j:مُبْتَسِمَةً].", fr: "L'enseignante est entrée en souriant." },
      { quand: "Un état exprimé par une phrase", en: "[v:جِئْتُ] [j:وَالْبَابُ مَفْتُوحٌ].", fr: "Je suis venu alors que la porte était ouverte." },
    ],
    francais:
      "Le français rend le حَالٌ par un gérondif (« en riant »), un adjectif (« content »), ou « alors que ». L'arabe l'exprime par un mot unique, à l'accusatif. Attention : le حَالٌ arabe s'accorde toujours en genre et en nombre avec le nom qu'il décrit, et il se met toujours à l'accusatif.",
    pieges: [
      { faux: "جَاءَ الْوَلَدُ [x:الضَّاحِكَ].", juste: "جَاءَ الْوَلَدُ [j:ضَاحِكًا].", pourquoi: "Le حَالٌ est indéfini : pas d'article." },
      { faux: "جَاءَتِ الْبِنْتُ [x:ضَاحِكًا].", juste: "جَاءَتِ الْبِنْتُ [j:ضَاحِكَةً].", pourquoi: "Le حَالٌ s'accorde avec celle qu'il décrit : féminin." },
      { faux: "جَاءَ الطُّلَّابُ [x:ضَاحِكُونَ].", juste: "جَاءَ الطُّلَّابُ [j:ضَاحِكِينَ].", pourquoi: "Le حَالٌ est à l'accusatif : le pluriel prend ـِينَ." },
    ],
    retenir: "Le حَالٌ répond à « comment ? » ; il est indéfini, accusatif, accordé.",
  },

  "ar-tamyiz": {
    regle:
      "Le تَمْيِيزٌ (complément de spécification) est un nom indéfini, singulier, à l'accusatif, qui lève un doute sur une quantité ou une qualité. On le trouve après les nombres de 11 à 99 (عِشْرُونَ كِتَابًا), après كَمْ (كَمْ كِتَابًا ؟), après les mesures (لِتْرٌ مَاءً, كِيلُو تُفَّاحًا) et pour préciser le sens d'une phrase entière (اِمْتَلَأَ الْكُوبُ مَاءً, تَصَبَّبَ عَرَقًا). Il répond à « de quoi ? » ou « en quoi ? ».",
    forme: [
      { nom: "Après un nombre", modele: "nombre (11 à 99) + nom singulier accusatif", exemple: "[a:عِشْرُونَ] [n:كِتَابًا]" },
      { nom: "Après une mesure", modele: "mesure + matière à l'accusatif", exemple: "لِتْرٌ [n:مَاءً]" },
      { nom: "Dans la phrase", modele: "verbe + sujet + nom à l'accusatif", exemple: "اِمْتَلَأَ الْكُوبُ [n:مَاءً]" },
    ],
    usages: [
      { quand: "Après un nombre", en: "اِشْتَرَيْتُ ثَلَاثِينَ [n:قَلَمًا].", fr: "J'ai acheté trente stylos." },
      { quand: "Après كَمْ", en: "كَمْ [n:سَاعَةً] نِمْتَ؟", fr: "Combien d'heures as-tu dormi ?" },
      { quand: "Pour préciser une mesure", en: "شَرِبْتُ كُوبًا [n:حَلِيبًا].", fr: "J'ai bu un verre de lait." },
      { quand: "Pour préciser une phrase", en: "طَابَ الرَّجُلُ [n:نَفْسًا].", fr: "L'homme a le cœur apaisé." },
    ],
    francais:
      "Le français emploie « de » : « vingt de livres » n'existe pas, on dit « vingt livres » ; mais pour une mesure : « un litre d'eau », « un verre de lait ». L'arabe n'a pas besoin de « de » : le nom suit, à l'accusatif. Enfin, ne confonds pas avec le حَالٌ : le حَالٌ décrit un état (adjectif), le تَمْيِيزٌ précise une quantité ou une matière (nom).",
    pieges: [
      { faux: "عِنْدِي عِشْرُونَ [x:الْكِتَابَ].", juste: "عِنْدِي عِشْرُونَ [n:كِتَابًا].", pourquoi: "Le تَمْيِيزٌ est indéfini : pas d'article." },
      { faux: "شَرِبْتُ لِتْرًا [x:مَاءٌ].", juste: "شَرِبْتُ لِتْرًا [n:مَاءً].", pourquoi: "Le تَمْيِيزٌ est à l'accusatif." },
      { faux: "كَمْ [x:كُتُبًا] قَرَأْتَ؟", juste: "كَمْ [n:كِتَابًا] قَرَأْتَ؟", pourquoi: "Le تَمْيِيزٌ de كَمْ est un singulier." },
    ],
    retenir: "Le تَمْيِيزٌ répond à « de quoi ? » : nom indéfini, singulier, accusatif.",
  },

  "ar-comparatif": {
    regle:
      "Le comparatif et le superlatif se forment sur le modèle أَفْعَلُ (masculin) ; le féminin de ce modèle est فُعْلَى (كُبْرَى, صُغْرَى). Pour comparer, on ajoute مِنْ et le terme de la comparaison, et le comparatif ne s'accorde pas : هُوَ أَكْبَرُ مِنِّي, هِيَ أَكْبَرُ مِنِّي. Le superlatif se fait de trois façons : أَفْعَلُ + nom indéfini singulier au génitif (أَكْبَرُ بَيْتٍ), أَفْعَلُ + nom défini pluriel au génitif (أَكْبَرُ الْبُيُوتِ), ou الْأَفْعَلُ avec l'article, qui s'accorde en genre et en nombre (الْأَكْبَرُ, الْكُبْرَى). Le modèle أَفْعَلُ est un diptote : pas de tanwîn.",
    forme: [
      { nom: "Comparatif", modele: "أَفْعَلُ + مِنْ + terme comparé", exemple: "[j:أَكْبَرُ] [k:مِنْ] أَخِي" },
      { nom: "Superlatif annexé", modele: "أَفْعَلُ + nom indéfini singulier au génitif · أَفْعَلُ + nom défini pluriel au génitif", exemple: "[j:أَكْبَرُ] [n:بَيْتٍ] · [j:أَكْبَرُ] [n:الْبُيُوتِ]" },
      { nom: "Superlatif avec l'article", modele: "الْأَفْعَلُ (masc.) · الْفُعْلَى (fém.)", exemple: "[j:الْأَكْبَرُ] · [j:الْكُبْرَى]" },
    ],
    usages: [
      { quand: "Comparer deux choses", en: "الصَّيْفُ [j:أَحَرُّ] [k:مِنَ] الشِّتَاءِ.", fr: "L'été est plus chaud que l'hiver." },
      { quand: "Comparer un féminin", en: "هِيَ [j:أَذْكَى] [k:مِنْ] أَخِيهَا.", fr: "Elle est plus intelligente que son frère." },
      { quand: "Le plus… de…", en: "هُوَ [j:أَجْمَلُ] [n:الْمَسَاجِدِ].", fr: "C'est la plus belle des mosquées." },
      { quand: "L'aîné, l'aînée", en: "جَاءَتِ الْأُخْتُ [j:الْكُبْرَى].", fr: "La sœur aînée est venue." },
    ],
    francais:
      "Le français dit « plus grand que » et « le plus grand » avec deux mots (plus, le plus). L'arabe utilise une seule forme, أَفْعَلُ, pour les deux : c'est le contexte (مِنْ, nom annexé, ou الْ) qui dit si c'est un comparatif ou un superlatif. Autre différence : en français, « plus grande » s'accorde au féminin ; en arabe, avec مِنْ, le comparatif reste invariable.",
    pieges: [
      { faux: "هِيَ [x:كُبْرَى] مِنِّي.", juste: "هِيَ [j:أَكْبَرُ] مِنِّي.", pourquoi: "Avec مِنْ, le comparatif reste au masculin أَفْعَلُ." },
      { faux: "هِيَ [x:الْأَكْبَرُ].", juste: "هِيَ [j:الْكُبْرَى].", pourquoi: "Avec l'article, l'adjectif s'accorde : féminin الْفُعْلَى." },
      { faux: "هُوَ أَكْبَرُ [x:الْبَيْتِ].", juste: "هُوَ أَكْبَرُ [n:الْبُيُوتِ].", pourquoi: "Un superlatif annexé veut un pluriel défini, ou un singulier indéfini." },
    ],
    retenir: "مِنْ : comparatif invariable ; الْ : superlatif accordé ; annexion : singulier indéfini ou pluriel défini.",
  },

  "ar-diptotes": {
    regle:
      "Un diptote (الْمَمْنُوعُ مِنَ الصَّرْفِ) est un nom qui ne reçoit pas le tanwîn, et dont le génitif prend la fatha au lieu de la kasra : جَاءَتْ فَاطِمَةُ, سَلَّمْتُ عَلَى فَاطِمَةَ, مَرَرْتُ بِفَاطِمَةَ. Sont diptotes : les noms propres féminins (فَاطِمَةُ, مَرْيَمُ), les noms propres étrangers (إِبْرَاهِيمُ, إِسْمَاعِيلُ), les adjectifs de modèle أَفْعَلُ dont le féminin est فَعْلَاءُ (أَحْمَرُ, حَمْرَاءُ), le comparatif أَفْعَلُ, et les pluriels brisés de modèle مَفَاعِلُ ou مَفَاعِيلُ (مَسَاجِدُ, مَدَارِسُ, مَفَاتِيحُ). Mais avec l'article الْ ou en annexion, le diptote reprend la kasra.",
    forme: [
      { nom: "Nominatif", modele: "damma, sans tanwîn", exemple: "جَاءَتْ [n:فَاطِمَةُ]" },
      { nom: "Accusatif", modele: "fatha, sans tanwîn", exemple: "رَأَيْتُ [n:فَاطِمَةَ]" },
      { nom: "Génitif", modele: "fatha au lieu de la kasra, sans tanwîn", exemple: "مَرَرْتُ بِ[n:فَاطِمَةَ]" },
      { nom: "Avec الْ ou annexion", modele: "kasra normale au génitif", exemple: "فِي [n:الْمَسَاجِدِ] · فِي [n:مَسَاجِدِ] الْمَدِينَةِ" },
    ],
    usages: [
      { quand: "Un nom propre féminin", en: "سَلَّمْتُ عَلَى [n:مَرْيَمَ].", fr: "J'ai salué Maryam." },
      { quand: "Un adjectif de couleur", en: "مَرَرْتُ بِسَيَّارَةٍ [n:حَمْرَاءَ].", fr: "Je suis passé près d'une voiture rouge." },
      { quand: "Un pluriel brisé en مَفَاعِلُ", en: "دَرَسْتُ فِي [n:مَدَارِسَ] كَثِيرَةٍ.", fr: "J'ai étudié dans beaucoup d'écoles." },
      { quand: "Le même pluriel défini", en: "دَرَسْتُ فِي [n:الْمَدَارِسِ] الْكَبِيرَةِ.", fr: "J'ai étudié dans les grandes écoles." },
    ],
    francais:
      "Le français ne connaît ni cas ni tanwîn. Pour un francophone, retiens ceci : un diptote est un mot « sans chapeau » (pas de tanwîn). C'est pour cela que la kasra se transforme en fatha au génitif indéfini : ce n'est pas une faute, c'est la règle.",
    pieges: [
      { faux: "مَرَرْتُ بِ[x:فَاطِمَةٍ].", juste: "مَرَرْتُ بِ[n:فَاطِمَةَ].", pourquoi: "Un diptote n'a ni tanwîn ni kasra à l'indéfini." },
      { faux: "فِي [x:الْمَسَاجِدَ]", juste: "فِي [n:الْمَسَاجِدِ]", pourquoi: "Avec l'article, le diptote reprend la kasra." },
      { faux: "رَأَيْتُ وَرْدَةً [x:حَمْرَاءً].", juste: "رَأَيْتُ وَرْدَةً [n:حَمْرَاءَ].", pourquoi: "Pas de tanwîn sur un diptote, même à l'accusatif." },
    ],
    retenir: "Diptote : pas de tanwîn, fatha au génitif ; avec الْ ou en annexion, la kasra revient.",
  },
};
