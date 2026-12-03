import type { Cours } from "../types";

/**
 * Grammaire arabe, paliers A1 et A2 : l'explication en français de chaque leçon.
 * L'arabe s'écrit tel quel dans le français ; les exemples arabes sont colorés ([n:…]).
 */
export const COURS: Record<string, Cours> = {
  "ar-genre": {
    regle:
      "L'arabe a deux genres : le masculin et le féminin. La marque habituelle du féminin est la tâ marbûta ة (un tâ « attaché »), qui se lit -a à la pause et -tu, -ti, -ta quand le mot est suivi : طَالِبٌ (un étudiant) → طَالِبَةٌ (une étudiante). La lettre qui précède ة porte toujours une fatha. Cette règle vaut pour les noms et pour les adjectifs. Quelques féminins n'ont pas de ة : il faut les connaître (شَمْسٌ, أَرْضٌ, نَارٌ, أُمٌّ, بِنْتٌ, أُخْتٌ), ainsi que les parties du corps qui vont par paire (يَدٌ, عَيْنٌ, رِجْلٌ, أُذُنٌ). Les noms de pays et de villes sont aussi féminins (مِصْرُ, مَكَّةُ).",
    forme: [
      { nom: "Masculin → féminin", modele: "mot + ـَةٌ", exemple: "[n:مُعَلِّمٌ] ← [r:مُعَلِّمَ][t:ةٌ]" },
      { nom: "Adjectif", modele: "adjectif + ـَةٌ", exemple: "[n:كَبِيرٌ] ← [r:كَبِيرَ][t:ةٌ]" },
      { nom: "Féminin sans ة", modele: "à apprendre par cœur", exemple: "[x:شَمْسٌ] · [x:أُمٌّ] · [x:يَدٌ]" },
    ],
    usages: [
      { quand: "Le féminin d'un métier ou d'un statut", en: "[n:طَالِبَةٌ] · [n:مُعَلِّمَةٌ] · [n:مُسْلِمَةٌ]", fr: "une étudiante, une professeure, une musulmane" },
      { quand: "Un féminin sans ة", en: "[x:الشَّمْسُ] [j:حَارَّةٌ].", fr: "Le soleil est chaud (adjectif au féminin)." },
      { quand: "Une chose féminine", en: "[n:سَيَّارَةٌ] [j:جَدِيدَةٌ]", fr: "une voiture neuve" },
    ],
    francais:
      "Comme en français, tout nom a un genre, et l'adjectif s'accorde. Mais en arabe la marque du féminin est écrite sur le mot dans la quasi-totalité des cas (ـَةٌ), alors que le français est plus capricieux (« le soleil », « la lune » en arabe : الشَّمْسُ féminin, الْقَمَرُ masculin). Les genres ne coïncident pas toujours avec ceux du français : un livre est masculin dans les deux langues, mais une porte est masculine en arabe (بَابٌ).",
    pieges: [
      { faux: "[x:الشَّمْسُ] حَارٌّ", juste: "[n:الشَّمْسُ] [j:حَارَّةٌ]", pourquoi: "شَمْسٌ n'a pas de ة, mais c'est un féminin : son adjectif prend ـَةٌ." },
      { faux: "[x:الْأُمُّ] طَيِّبٌ", juste: "[n:الْأُمُّ] [j:طَيِّبَةٌ]", pourquoi: "Tout nom désignant une femme est féminin, même sans ة." },
      { faux: "[x:خَلِيفَةٌ] جَدِيدَةٌ", juste: "[n:خَلِيفَةٌ] [j:جَدِيدٌ]", pourquoi: "خَلِيفَةٌ (calife) est un homme : le mot est masculin malgré son ة et prend un adjectif masculin." },
    ],
    retenir: "Féminin = ـَةٌ, sauf une courte liste de féminins sans ة à connaître : شَمْسٌ, أَرْضٌ, أُمٌّ, يَدٌ, عَيْنٌ.",
  },

  "ar-article": {
    regle:
      "L'arabe n'a pas de mot pour « un » : un nom indéfini porte le tanwîn, une voyelle doublée sur sa dernière lettre (ـٌ nominatif, ـً accusatif, ـٍ génitif). Pour « le, la, les », on ajoute devant le mot l'article الْـ, le même pour tous les genres et tous les nombres ; le nom perd alors son tanwîn et garde une voyelle simple (كِتَابٌ → الْكِتَابُ). Devant les 14 lettres solaires (ت ث د ذ ر ز س ش ص ض ط ظ ل ن), le lâm de l'article s'écrit mais ne se prononce pas : la lettre suivante prend la chadda (الشَّمْسُ). Devant les 14 lettres lunaires, il se prononce (الْقَمَرُ). Au tanwîn de l'accusatif, on ajoute en général un alif muet (قَلَمًا), sauf après ة et après un ء précédé d'un alif (مَدْرَسَةً, سَمَاءً).",
    forme: [
      { nom: "Indéfini", modele: "nom + tanwîn", exemple: "[n:كِتَابٌ] · [n:قَلَمًا] · [n:بَيْتٍ]" },
      { nom: "Défini, lettre lunaire", modele: "الْ + nom + voyelle simple", exemple: "[d:الْ][n:قَمَرُ] · [d:الْ][n:بَابُ]" },
      { nom: "Défini, lettre solaire", modele: "ال + lettre doublée (chadda)", exemple: "[d:ال][n:شَّمْسُ] · [d:ال][n:رَّجُلُ]" },
    ],
    usages: [
      { quand: "Un nom indéfini", en: "[n:قَلَمٌ] · [n:مَدْرَسَةٌ]", fr: "un stylo, une école" },
      { quand: "Un nom défini devant une lunaire", en: "[d:الْ][n:وَلَدُ] · [d:الْ][n:مَسْجِدُ]", fr: "le garçon, la mosquée" },
      { quand: "Un nom défini devant une solaire", en: "[d:ال][n:طَّالِبُ] · [d:ال][n:دَّرْسُ]", fr: "l'étudiant, la leçon" },
    ],
    francais:
      "Le français distingue « un » et « le ». L'arabe aussi, mais « un » n'est pas un mot : c'est la terminaison du nom (le tanwîn). Et l'article est unique : pas de le / la / les. Autre différence : l'arabe n'a pas de contraction du type « de + le = du » ; seul لِـ + الْـ se fond en لِلْ (leçon des prépositions).",
    pieges: [
      { faux: "[x:الْكِتَابٌ] جَدِيدٌ", juste: "[d:الْ][n:كِتَابُ] جَدِيدٌ", pourquoi: "Un nom défini ne garde pas son tanwîn : une damma simple suffit." },
      { faux: "[x:الْشَّمْسُ]", juste: "[d:ال][n:شَّمْسُ]", pourquoi: "Devant une lettre solaire, le lâm n'a pas de soukoun et la lettre suivante porte la chadda." },
      { faux: "[x:الشَّمْسُ] (prononcé al-shams)", juste: "[d:ال][n:شَّمْسُ] (ash-shams)", pourquoi: "Le lâm reste écrit, mais on ne le prononce pas devant une solaire." },
    ],
    retenir: "« Un » = le tanwîn ; « le » = الْـ, jamais les deux ensemble ; lunaire : on lit le lâm, solaire : on le double sur la lettre suivante.",
  },

  "ar-phrase-nominale": {
    regle:
      "La phrase nominale commence par un nom ou un pronom, et non par un verbe. Elle a deux piliers : le sujet (الْمُبْتَدَأُ), défini, et ce qu'on en dit (الْخَبَرُ), le plus souvent indéfini. Tous deux sont au nominatif (damma ou tanwîn de damma). Il n'y a pas de verbe « être » au présent : الْبَيْتُ كَبِيرٌ se traduit « la maison est grande ». Le khabar s'accorde en genre et en nombre avec le sujet ; il peut aussi être un groupe avec préposition (عَلَى الطَّاوِلَةِ) ou un adverbe de lieu.",
    forme: [
      { nom: "Phrase de base", modele: "sujet défini + khabar indéfini", exemple: "[s:الْبَيْتُ] [c:كَبِيرٌ]" },
      { nom: "Avec un pronom sujet", modele: "pronom + khabar", exemple: "[s:أَنَا] [c:طَالِبٌ]" },
      { nom: "Avec un complément de lieu", modele: "sujet + préposition + nom", exemple: "[s:الْكِتَابُ] [c:فِي الْحَقِيبَةِ]" },
    ],
    usages: [
      { quand: "Décrire", en: "[s:الْمَدِينَةُ] [c:كَبِيرَةٌ].", fr: "La ville est grande." },
      { quand: "Se présenter", en: "[s:أَنَا] [c:مُعَلِّمٌ].", fr: "Je suis professeur." },
      { quand: "Situer", en: "[s:الْوَلَدُ] [c:فِي الْبَيْتِ].", fr: "Le garçon est dans la maison." },
      { quand: "Un pluriel de choses", en: "[s:الْكُتُبُ] [c:جَدِيدَةٌ].", fr: "Les livres sont nouveaux (féminin singulier)." },
    ],
    francais:
      "Le français ne peut pas se passer du verbe « être » : « la maison grande » n'est pas une phrase. L'arabe, lui, le sous-entend au présent. En revanche, pour le passé ou le futur, il faudra le verbe كَانَ (il était). Autre point : l'article joue un rôle de ponctuation : défini + indéfini = phrase ; défini + défini = groupe nominal (« la grande maison »).",
    pieges: [
      { faux: "[x:الْبَيْتُ الْكَبِيرُ]", juste: "[s:الْبَيْتُ] [c:كَبِيرٌ]", pourquoi: "Avec الْـ sur les deux mots, ce n'est plus une phrase mais « la grande maison »." },
      { faux: "[x:الْمَدْرَسَةُ] جَدِيدٌ", juste: "[s:الْمَدْرَسَةُ] [c:جَدِيدَةٌ]", pourquoi: "Le khabar s'accorde en genre : مَدْرَسَةٌ est féminin." },
      { faux: "أَنَا [x:كَانَ] طَالِبٌ", juste: "[s:أَنَا] [c:طَالِبٌ]", pourquoi: "Au présent, on ne met aucun verbe « être »." },
    ],
    retenir: "Sujet défini + khabar indéfini : pas de verbe « être », et le khabar s'accorde avec le sujet.",
  },

  "ar-demonstratifs": {
    regle:
      "Les démonstratifs (أَسْمَاءُ الْإِشَارَةِ) montrent une chose ou une personne. Ils varient selon le genre et la distance : proche, هٰذَا (masculin) et هٰذِهِ (féminin) ; loin, ذٰلِكَ (masculin) et تِلْكَ (féminin) ; pour des personnes au pluriel, هٰؤُلَاءِ (proche). Ils précèdent le nom et sont invariables quant au cas. Deux emplois à distinguer : devant un nom indéfini, le démonstratif est le sujet d'une phrase (هٰذَا كِتَابٌ, « ceci est un livre ») ; devant un nom défini, il fait groupe avec lui (هٰذَا الْكِتَابُ, « ce livre ») et la phrase continue.",
    forme: [
      { nom: "Proche", modele: "هٰذَا (m.) · هٰذِهِ (f.)", exemple: "[a:هٰذَا] [d:الْ][n:وَلَدُ] · [a:هٰذِهِ] [d:الْ][n:بِنْتُ]" },
      { nom: "Loin", modele: "ذٰلِكَ (m.) · تِلْكَ (f.)", exemple: "[a:ذٰلِكَ] [d:الْ][n:بَيْتُ] · [a:تِلْكَ] [d:ال][n:سَّيَّارَةُ]" },
      { nom: "Pluriel de personnes", modele: "هٰؤُلَاءِ + nom défini", exemple: "[a:هٰؤُلَاءِ] [d:الْ][n:أَوْلَادُ]" },
    ],
    usages: [
      { quand: "Identifier", en: "[a:هٰذَا] [n:كِتَابٌ].", fr: "Ceci est un livre." },
      { quand: "Désigner et décrire", en: "[a:هٰذِهِ] [d:الْ][n:مَدْرَسَةُ] [j:كَبِيرَةٌ].", fr: "Cette école est grande." },
      { quand: "Désigner de loin", en: "[a:ذٰلِكَ] [d:الْ][n:بَيْتُ] [j:جَدِيدٌ].", fr: "Cette maison-là est neuve." },
      { quand: "Des choses au pluriel", en: "[a:هٰذِهِ] [d:الْ][n:كُتُبُ] [j:جَدِيدَةٌ].", fr: "Ces livres sont nouveaux." },
    ],
    francais:
      "Le français a « ce / cet / cette / ces » devant le nom et « celui-ci, celui-là » pour distinguer. L'arabe a la même idée, mais, quand le démonstratif accompagne un nom, ce nom prend l'article (« ce le livre »). Autre différence : un pluriel de choses n'utilise pas هٰؤُلَاءِ (réservé aux personnes) mais هٰذِهِ.",
    pieges: [
      { faux: "[x:هٰذَا] الْبِنْتُ صَغِيرَةٌ", juste: "[a:هٰذِهِ] [d:الْ][n:بِنْتُ] [j:صَغِيرَةٌ]", pourquoi: "Le démonstratif s'accorde en genre avec le nom : fille = féminin." },
      { faux: "[x:هٰؤُلَاءِ] الْكُتُبُ جَدِيدَةٌ", juste: "[a:هٰذِهِ] [d:الْ][n:كُتُبُ] [j:جَدِيدَةٌ]", pourquoi: "هٰؤُلَاءِ ne s'emploie que pour des personnes." },
      { faux: "[x:هٰذَا الْكِتَابُ]", juste: "[a:هٰذَا] [n:كِتَابٌ]", pourquoi: "Pour dire « ceci est un livre », le nom n'a pas d'article ; avec الْـ, on obtient seulement « ce livre »." },
    ],
    retenir: "هٰذَا / هٰذِهِ de près, ذٰلِكَ / تِلْكَ de loin ; sans article c'est une phrase, avec article c'est un groupe.",
  },

  "ar-pronoms": {
    regle:
      "Il y a deux sortes de pronoms. Les pronoms isolés (ضَمَائِرُ مُنْفَصِلَةٌ) sont des mots à part, qui servent de sujet : أَنَا (je), أَنْتَ (tu, m.), أَنْتِ (tu, f.), هُوَ (il), هِيَ (elle), نَحْنُ (nous), أَنْتُمْ (vous), هُمْ (ils). Les pronoms attachés (ضَمَائِرُ مُتَّصِلَةٌ) se collent à la fin d'un mot : sur un nom, ils veulent dire « mon, ton, son… » (ـِي, ـكَ, ـكِ, ـهُ, ـهَا, ـنَا, ـكُمْ, ـهُمْ) ; sur une préposition, ils veulent dire « moi, toi, lui… » (مَعَهُ, avec lui). Le nom qui reçoit un pronom attaché devient défini : pas d'article, pas de tanwîn. La tâ marbûta redevient un vrai ت : مَدْرَسَةٌ → مَدْرَسَتُنَا.",
    forme: [
      { nom: "Pronoms isolés", modele: "أَنَا, أَنْتَ, أَنْتِ, هُوَ, هِيَ, نَحْنُ", exemple: "[o:هُوَ] مُعَلِّمٌ وَ[o:هِيَ] مُعَلِّمَةٌ." },
      { nom: "Attachés à un nom", modele: "ـِي · ـكَ · ـكِ · ـهُ · ـهَا · ـنَا", exemple: "[n:كِتَابِ][o:ي] · [n:كِتَابُ][o:هَا] · [n:بَيْتُ][o:نَا]" },
      { nom: "Attachés à une préposition", modele: "مَعَ · لَ · فِي · مِنْ… + pronom", exemple: "[k:مَعَ][o:كَ] · [k:لَ][o:هُ] · [k:فِي][o:هِ]" },
    ],
    usages: [
      { quand: "Se présenter", en: "[o:أَنَا] مُعَلِّمٌ.", fr: "Je suis professeur." },
      { quand: "Posséder", en: "[n:كِتَابُ][o:كَ] جَدِيدٌ.", fr: "Ton livre est neuf." },
      { quand: "Être avec quelqu'un", en: "[k:مَعَ][o:هَا] قَلَمٌ.", fr: "Elle a un stylo (avec elle, un stylo)." },
      { quand: "Un nom féminin avec un pronom", en: "[n:مَدْرَسَتُ][o:نَا] كَبِيرَةٌ.", fr: "Notre école est grande." },
    ],
    francais:
      "Le français place « mon, ton, son » devant le nom et accorde avec la chose possédée (« son livre » se dit pareil à lui comme à elle). L'arabe place l'étiquette derrière le nom et distingue « à lui » de « à elle » : كِتَابُهُ et كِتَابُهَا. Le français a aussi besoin de « avoir » ; l'arabe dit « chez moi » (عِنْدِي) ou « à moi » (لِي).",
    pieges: [
      { faux: "[x:الْكِتَابُهُ] جَدِيدٌ", juste: "[n:كِتَابُ][o:هُ] جَدِيدٌ", pourquoi: "Un nom avec pronom attaché n'a pas d'article." },
      { faux: "[x:مَدْرَسَةُنَا]", juste: "[n:مَدْرَسَتُ][o:نَا]", pourquoi: "Devant un pronom attaché, ة redevient ت." },
      { faux: "فِي [x:كِتَابُكَ]", juste: "[k:فِي] [n:كِتَابِ][o:كَ]", pourquoi: "Après une préposition, le nom est au génitif : kasra devant le pronom." },
    ],
    retenir: "Isolé = un mot à part (sujet) ; attaché = une étiquette collée : le nom n'a alors ni article ni tanwîn.",
  },

  "ar-idafa": {
    regle:
      "L'annexion (الْإِضَافَةُ) réunit deux noms : le premier (الْمُضَافُ) appartient au second (الْمُضَافُ إِلَيْهِ). Elle traduit le français « de » entre deux noms : كِتَابُ الطَّالِبِ, « le livre de l'élève ». Le premier terme n'a jamais d'article ni de tanwîn ; il prend la voyelle que sa fonction demande (damma au sujet, fatha au complément, kasra après une préposition). Le second terme est toujours au génitif, et c'est lui qui décide de la définition de l'ensemble : défini (الطَّالِبِ) ou indéfini (طَالِبٍ). On peut enchaîner plusieurs maillons ; seul le dernier peut avoir l'article.",
    forme: [
      { nom: "L'annexion simple", modele: "premier terme nu + second terme au génitif", exemple: "[n:بَيْتُ] [d:الْ][c:مُعَلِّمِ]" },
      { nom: "Annexion indéfinie", modele: "premier terme + second terme indéfini", exemple: "[n:كِتَابُ] [c:طَالِبٍ]" },
      { nom: "Annexion à trois termes", modele: "terme + terme + terme au génitif", exemple: "[n:بَابُ] [n:بَيْتِ] [d:الْ][c:مُعَلِّمِ]" },
    ],
    usages: [
      { quand: "La possession", en: "[n:كِتَابُ] [d:ال][c:طَّالِبِ] [j:جَدِيدٌ].", fr: "Le livre de l'élève est neuf." },
      { quand: "Après une préposition", en: "[k:فِي] [n:بَيْتِ] [d:الْ][c:مُعَلِّمِ]", fr: "dans la maison du professeur" },
      { quand: "Un premier terme féminin", en: "[n:سَيَّارَةُ] [d:الْ][c:أَبِ] [j:كَبِيرَةٌ].", fr: "La voiture du père est grande." },
      { quand: "Un premier terme pluriel masculin (sans nûn)", en: "[n:مُعَلِّمُو] [d:الْ][c:مَدْرَسَةِ]", fr: "les professeurs de l'école" },
    ],
    francais:
      "Le français utilise « de » : « le livre de l'élève ». L'arabe n'a aucun mot à la place : les deux noms se touchent. Attention à l'ordre : en français on dit « la maison du professeur » avec l'article sur le premier terme ; en arabe, c'est l'inverse, le premier est nu et la définition vient du second. Le nûn final du duel et du pluriel masculin tombe quand ce nom est premier terme (مُعَلِّمُو الْمَدْرَسَةِ).",
    pieges: [
      { faux: "[x:الْكِتَابُ] الطَّالِبِ", juste: "[n:كِتَابُ] [d:ال][c:طَّالِبِ]", pourquoi: "Le premier terme de l'annexion n'a jamais l'article." },
      { faux: "[x:كِتَابٌ] الطَّالِبِ", juste: "[n:كِتَابُ] [d:ال][c:طَّالِبِ]", pourquoi: "Le tanwîn disparaît : le premier terme garde une voyelle simple." },
      { faux: "كِتَابُ [x:الطَّالِبُ]", juste: "[n:كِتَابُ] [d:ال][c:طَّالِبِ]", pourquoi: "Le second terme est toujours au génitif : kasra." },
    ],
    retenir: "Premier terme nu, second terme au génitif et c'est lui qui donne la définition de tout le groupe.",
  },

  "ar-adjectif": {
    regle:
      "L'adjectif épithète (النَّعْتُ) suit toujours son nom et s'accorde avec lui sur quatre points : la définition (si le nom a الْـ, l'adjectif aussi), le genre (masculin ou féminin), le nombre (singulier, duel, pluriel) et le cas (nominatif, accusatif, génitif). Au pluriel, il y a une exception : le pluriel des choses (et des animaux) s'accorde comme un féminin singulier (كُتُبٌ جَدِيدَةٌ) ; le pluriel des personnes prend un adjectif pluriel (مُعَلِّمُونَ مُجْتَهِدُونَ).",
    forme: [
      { nom: "Indéfini", modele: "nom + adjectif, tous deux avec tanwîn", exemple: "[n:مَدِينَةٌ] [j:كَبِيرَةٌ]" },
      { nom: "Défini", modele: "الْ + nom + الْ + adjectif", exemple: "[d:الْ][n:مَدِينَةُ] [d:الْ][j:كَبِيرَةُ]" },
      { nom: "Au génitif ou à l'accusatif", modele: "même cas que le nom", exemple: "[k:فِي] [d:الْ][n:مَدْرَسَةِ] [d:الْ][j:جَدِيدَةِ]" },
    ],
    usages: [
      { quand: "Qualifier un nom indéfini", en: "[n:بَيْتٌ] [j:كَبِيرٌ]", fr: "une grande maison" },
      { quand: "Qualifier un nom défini", en: "[d:الْ][n:بِنْتُ] [d:الْ][j:صَغِيرَةُ]", fr: "la petite fille" },
      { quand: "Un complément à l'accusatif", en: "رَأَيْتُ [n:بَيْتًا] [j:كَبِيرًا].", fr: "J'ai vu une grande maison." },
      { quand: "Un adjectif après une annexion", en: "[n:كِتَابُ] [d:ال][c:طَّالِبِ] [d:الْ][j:جَدِيدُ]", fr: "le nouveau livre de l'élève (l'adjectif est au nominatif : il décrit le livre)" },
    ],
    francais:
      "Comme en français, l'adjectif s'accorde en genre et en nombre, mais il est presque toujours placé après le nom, et il reprend aussi l'article et le cas. Autre différence : en français, « les livres sont nouveaux » met l'adjectif au pluriel ; en arabe, pour des choses, on dit « les livres est nouvelle » (كُتُبٌ جَدِيدَةٌ).",
    pieges: [
      { faux: "[x:الْبَيْتُ] كَبِيرٌ (pour dire « la grande maison »)", juste: "[d:الْ][n:بَيْتُ] [d:الْ][j:كَبِيرُ]", pourquoi: "Sans الْـ sur l'adjectif, c'est une phrase (« la maison est grande »), pas un groupe." },
      { faux: "[d:الْ][n:مَدْرَسَةُ] [x:الْجَدِيدُ]", juste: "[d:الْ][n:مَدْرَسَةُ] [d:الْ][j:جَدِيدَةُ]", pourquoi: "L'adjectif suit le genre du nom : féminin." },
      { faux: "[d:الْ][n:كُتُبُ] [x:الْجَدِيدَاتُ]", juste: "[d:الْ][n:كُتُبُ] [d:الْ][j:جَدِيدَةُ]", pourquoi: "Un pluriel de choses prend un féminin singulier." },
    ],
    retenir: "L'adjectif vient après le nom et copie sa définition, son genre, son nombre et son cas ; pluriel de choses = féminin singulier.",
  },

  "ar-prepositions": {
    regle:
      "Les prépositions (حُرُوفُ الْجَرِّ) précèdent un nom qu'elles mettent au génitif (kasra ou tanwîn de kasra). Les cinq grandes sont : فِي (dans, en), عَلَى (sur), مِنْ (de, depuis, parmi), إِلَى (vers, jusqu'à), عَنْ (au sujet de, loin de). Trois prépositions d'une seule lettre se collent au mot : بِـ (avec, au moyen de, dans), لِـ (à, pour ; indique aussi la possession) et كَـ (comme). لِـ + الْـ donne لِلْ ; devant الْـ, une préposition qui finit par un soukoun prend une voyelle (مِنَ الْبَيْتِ, عَنِ الْبَيْتِ). Avec un pronom attaché, عَلَى et إِلَى deviennent عَلَيْـ et إِلَيْـ (عَلَيْهِ, إِلَيْهِ), et لِـ devient لَـ (لَهُ).",
    forme: [
      { nom: "Préposition séparée", modele: "préposition + nom au génitif", exemple: "[k:فِي] [d:الْ][n:بَيْتِ]" },
      { nom: "Préposition attachée", modele: "بِـ · لِـ · كَـ + nom", exemple: "[k:بِ][d:الْ][n:قَلَمِ] · [k:لِ][d:لْ][n:مُعَلِّمِ] · [k:كَ][d:الْ][n:قَمَرِ]" },
      { nom: "Avec un pronom", modele: "préposition + pronom attaché", exemple: "[k:مَعَ][o:كَ] · [k:عَلَيْ][o:هَا] · [k:لَ][o:نَا]" },
    ],
    usages: [
      { quand: "Le lieu", en: "[s:الْكِتَابُ] [k:عَلَى] [d:ال][n:طَّاوِلَةِ].", fr: "Le livre est sur la table." },
      { quand: "Le trajet", en: "ذَهَبَ الْوَلَدُ [k:مِنَ] [d:الْ][n:مَدْرَسَةِ] [k:إِلَى] [d:الْ][n:بَيْتِ].", fr: "Le garçon est allé de l'école à la maison." },
      { quand: "L'instrument", en: "كَتَبْتُ [k:بِ][d:الْ][n:قَلَمِ].", fr: "J'ai écrit avec le stylo." },
      { quand: "Dire qu'on a", en: "[k:لِ][d:لْ][n:مُعَلِّمِ] [s:قَلَمٌ].", fr: "Le professeur a un stylo." },
    ],
    francais:
      "Les prépositions françaises sont des mots indépendants et se contractent (« de + le = du »). En arabe, trois d'entre elles se collent au nom, et toutes imposent le génitif. Dans l'ordre inverse du français, l'arabe dit souvent « au professeur un stylo » pour « le professeur a un stylo ».",
    pieges: [
      { faux: "فِي [x:الْبَيْتُ]", juste: "[k:فِي] [d:الْ][n:بَيْتِ]", pourquoi: "Après une préposition, le nom est au génitif." },
      { faux: "[x:مِنْ] الْمَدْرَسَةِ", juste: "[k:مِنَ] [d:الْ][n:مَدْرَسَةِ]", pourquoi: "Deux soukouns ne se suivent pas : مِنْ devient مِنَ devant الْـ." },
      { faux: "[x:لِالْمُعَلِّمِ]", juste: "[k:لِ][d:لْ][n:مُعَلِّمِ]", pourquoi: "L'alif de l'article tombe après لِـ : on écrit لِلْ." },
    ],
    retenir: "Préposition = génitif ; بِـ, لِـ, كَـ se collent ; عَلَى et إِلَى donnent عَلَيْ et إِلَيْ devant un pronom.",
  },

  "ar-duel-pluriels-reguliers": {
    regle:
      "L'arabe a trois nombres : le singulier, le duel (exactement deux) et le pluriel (plus de deux). Le duel (الْمُثَنَّى) se forme en ajoutant ـَانِ au nominatif, ـَيْنِ à l'accusatif et au génitif : كِتَابَانِ, كِتَابَيْنِ. Avec une tâ marbûta, ة devient ت : مَدْرَسَتَانِ. Le pluriel masculin régulier (جَمْعُ الْمُذَكَّرِ السَّالِمُ) ajoute ـُونَ au nominatif, ـِينَ à l'accusatif et au génitif : مُعَلِّمُونَ, مُعَلِّمِينَ. Il sert surtout pour des hommes (métiers, participes). Le pluriel féminin régulier (جَمْعُ الْمُؤَنَّثِ السَّالِمُ) retire ة et ajoute ـَاتٌ : طَالِبَاتٌ. Au nominatif défini : ـَاتُ ; à l'accusatif et au génitif : ـَاتِ (une seule forme). Beaucoup de noms n'ont pas de pluriel régulier : ils prennent un pluriel brisé.",
    forme: [
      { nom: "Duel", modele: "ـَانِ (nominatif) · ـَيْنِ (accusatif, génitif)", exemple: "[n:كِتَابَ][t:انِ] · [n:كِتَابَ][t:يْنِ]" },
      { nom: "Pluriel masculin régulier", modele: "ـُونَ (nominatif) · ـِينَ (accusatif, génitif)", exemple: "[n:مُسْلِمُ][t:ونَ] · [n:مُسْلِمِ][t:ينَ]" },
      { nom: "Pluriel féminin régulier", modele: "(sans ة) + ـَاتٌ", exemple: "[n:مُسْلِمَ][t:اتٌ] · [n:كَلِمَ][t:اتٌ]" },
    ],
    usages: [
      { quand: "Deux personnes, sujet", en: "[n:الطَّالِبَ][t:انِ] فِي الْبَيْتِ.", fr: "Les deux étudiants sont dans la maison." },
      { quand: "Un complément au génitif", en: "[k:عَلَى] [d:الْ][n:طَالِبَ][t:يْنِ]", fr: "sur les deux étudiants" },
      { quand: "Un groupe d'hommes, nominatif", en: "[d:الْ][n:مُعَلِّمُ][t:ونَ] فِي الْمَدْرَسَةِ.", fr: "Les professeurs sont à l'école." },
      { quand: "Un groupe de femmes, après une préposition", en: "[k:مَعَ] [d:الْ][n:مُعَلِّمَ][t:اتِ]", fr: "avec les professeures" },
    ],
    francais:
      "Le français n'a pas de duel : « deux livres » est un simple pluriel. En arabe, deux se dit par une forme à part, sans nombre devant : كِتَابَانِ, et non « اِثْنَانِ كُتُبٌ ». Côté pluriel, l'arabe change la terminaison selon le cas, alors que le français ne bouge pas.",
    pieges: [
      { faux: "[x:الطَّالِبَةَانِ]", juste: "[n:الطَّالِبَ][t:تَانِ]", pourquoi: "Avec ة, on garde un vrai ت : طَالِبَتَانِ." },
      { faux: "رَأَيْتُ [x:طَالِبَانِ]", juste: "رَأَيْتُ [n:طَالِبَ][t:يْنِ]", pourquoi: "Un complément d'objet est à l'accusatif : ـَيْنِ." },
      { faux: "[x:مُعَلِّمَاتُونَ]", juste: "[n:مُعَلِّمَ][t:اتٌ]", pourquoi: "ـُونَ est réservé au masculin ; le féminin prend ـَاتٌ." },
    ],
    retenir: "Duel : ـَانِ / ـَيْنِ ; pluriel masculin : ـُونَ / ـِينَ ; pluriel féminin : ـَاتٌ ; alif et wâw au nominatif, yâ ailleurs.",
  },

  "ar-pluriels-brises": {
    regle:
      "Le pluriel brisé (جَمْعُ التَّكْسِيرِ) casse la forme du singulier : les lettres de la racine restent, mais les voyelles changent et une ou plusieurs lettres s'ajoutent, selon un moule. Il y a une trentaine de moules ; les premiers à connaître sont أَفْعَالٌ (وَلَدٌ → أَوْلَادٌ), فُعُولٌ (بَيْتٌ → بُيُوتٌ), فِعَالٌ (جَبَلٌ → جِبَالٌ), فُعُلٌ (كِتَابٌ → كُتُبٌ) et فُعَلَاءُ (عَالِمٌ → عُلَمَاءُ). Aucune règle ne dit quel moule prendra tel mot : on apprend le pluriel avec le singulier. Un pluriel brisé de choses s'accorde au féminin singulier (كُتُبٌ جَدِيدَةٌ). Le moule فُعَلَاءُ ne prend pas de tanwîn (c'est un mot à déclinaison réduite).",
    forme: [
      { nom: "Moule أَفْعَالٌ", modele: "أَ + 1re lettre + 2e lettre + ا + 3e lettre", exemple: "[p:أَ][r:وْلَ][p:ا][r:دٌ] · [p:أَ][r:قْلَ][p:ا][r:مٌ]" },
      { nom: "Moule فُعُولٌ", modele: "1re + ُ + 2e + ُ + و + 3e", exemple: "[r:بُيُ][p:و][r:تٌ] · [r:دُرُ][p:و][r:سٌ]" },
      { nom: "Moule فِعَالٌ", modele: "1re + ِ + 2e + َ + ا + 3e", exemple: "[r:جِبَ][p:ا][r:لٌ] · [r:رِجَ][p:ا][r:لٌ]" },
      { nom: "Moule فُعُلٌ", modele: "1re + ُ + 2e + ُ + 3e", exemple: "[r:كُتُبٌ] · [r:مُدُنٌ]" },
      { nom: "Moule فُعَلَاءُ", modele: "1re + ُ + 2e + َ + 3e + اء", exemple: "[r:عُلَمَ][p:اءُ] · [r:وُزَرَ][p:اءُ]" },
    ],
    usages: [
      { quand: "Des objets", en: "[d:الْ][n:أَقْلَامُ] [j:جَدِيدَةٌ].", fr: "Les stylos sont neufs." },
      { quand: "Des lieux", en: "[d:الْ][n:بُيُوتُ] [j:كَبِيرَةٌ].", fr: "Les maisons sont grandes." },
      { quand: "Des personnes", en: "[d:الْ][n:عُلَمَاءُ] فِي الْمَدِينَةِ.", fr: "Les savants sont dans la ville." },
      { quand: "Un pluriel après préposition", en: "[k:عَلَى] [d:الْ][n:أَبْوَابِ]", fr: "sur les portes" },
    ],
    francais:
      "Le français forme son pluriel en ajoutant un -s ; quelques mots font exception (« cheval → chevaux », « œil → yeux »). En arabe, c'est le contraire : la majorité des noms ont un pluriel brisé et seuls certains noms (les participes, les métiers, les mots féminins en ة) ont un pluriel régulier. Il faut donc apprendre le pluriel en même temps que le mot, comme on apprend « œil / yeux ».",
    pieges: [
      { faux: "[x:بَيْتُونَ] كَبِيرَةٌ", juste: "[n:بُيُوتٌ] [j:كَبِيرَةٌ]", pourquoi: "بَيْتٌ n'a pas de pluriel régulier : il prend le moule فُعُولٌ." },
      { faux: "[x:كُتُبٌ] جَدِيدُونَ", juste: "[n:كُتُبٌ] [j:جَدِيدَةٌ]", pourquoi: "Un pluriel de choses prend un adjectif féminin singulier." },
      { faux: "[x:رَجُلُونَ]", juste: "[n:رِجَالٌ]", pourquoi: "رَجُلٌ forme un pluriel brisé sur le moule فِعَالٌ." },
    ],
    retenir: "Le pluriel brisé change le moule du mot : on l'apprend avec le singulier (كِتَابٌ — كُتُبٌ), et on l'accorde au féminin singulier pour des choses.",
  },
};
