import type { Cours } from "../types";

/**
 * Le Truchement, arabe : conjugaison, niveaux A1 et A2. L'explication en français de chaque leçon.
 * L'arabe des exemples est entièrement vocalisé et coloré comme dans la démonstration.
 */
export const COURS: Record<string, Cours> = {
  "ar-accompli": {
    regle:
      "L'accompli (الْمَاضِي) dit qu'une action est terminée. Sa forme de base est celle de « il » : كَتَبَ, trois lettres de racine (ك ت ب) avec une fatha sur chacune. Pour les autres personnes, on colle une terminaison à cette base : ـتْ pour « elle », ـتُ pour « je », ـتَ ou ـتِ pour « tu » (garçon ou fille), ـنَا pour « nous », ـُوا pour « ils ». Devant ـتُ, ـتَ, ـتِ et ـنَا, la dernière lettre de la racine porte un soukoun.",
    forme: [
      { nom: "Il", modele: "racine + ـَ (aucune terminaison)", exemple: "[r:كَتَبَ]" },
      { nom: "Elle", modele: "racine + ـَتْ", exemple: "[r:كَتَبَ][t:تْ]" },
      { nom: "Je, tu (garçon), tu (fille)", modele: "racine + soukoun + ـتُ / ـتَ / ـتِ", exemple: "[r:كَتَبْ][t:تُ] · [r:كَتَبْ][t:تَ] · [r:كَتَبْ][t:تِ]" },
      { nom: "Nous", modele: "racine + soukoun + ـنَا", exemple: "[r:كَتَبْ][t:نَا]" },
      { nom: "Ils", modele: "racine + ـُوا (l'alif final est muet)", exemple: "[r:كَتَبُ][t:وا]" },
    ],
    usages: [
      { quand: "Une action finie, à la première personne", en: "[r:ذَهَبْ][t:تُ] إِلَى السُّوقِ.", fr: "Je suis allé au marché." },
      { quand: "Un récit : plusieurs verbes d'affilée, à « ils »", en: "[r:دَخَلُ][t:وا] ثُمَّ [r:جَلَسُ][t:وا].", fr: "Ils sont entrés, puis ils se sont assis." },
      { quand: "« Elle », devant un mot qui commence par الْـ (le tâ prend une kasra)", en: "[r:فَتَحَ][t:تِ] الْبِنْتُ الْبَابَ.", fr: "La fille a ouvert la porte." },
    ],
    francais:
      "Le français utilise un auxiliaire (« j'ai », « nous avons ») et le participe, avec un pronom devant. L'arabe fait tout avec un seul mot, dont la fin porte la personne. Le verbe arabe ne distingue pas le passé composé du passé simple : كَتَبْتُ peut se traduire par « j'ai écrit » ou « j'écrivis ». En revanche, il garde toujours la trace du genre à « tu » (ـتَ ou ـتِ), ce que le français ne fait pas.",
    pieges: [
      { faux: "[x:كَتَبَتُ] رِسَالَةً.", juste: "[r:كَتَبْ][t:تُ] رِسَالَةً.", pourquoi: "Avec ـتُ, la dernière lettre de la racine prend un soukoun ; la fatha est réservée à « il » et à « elle »." },
      { faux: "[x:كَتَبْتَ] يَا فَاطِمَةُ.", juste: "[r:كَتَبْ][t:تِ] يَا فَاطِمَةُ.", pourquoi: "Pour une fille, le tâ de « tu » prend une kasra, pas une fatha." },
    ],
    retenir: "Une seule base (كَتَبَ) et une terminaison qui dit qui a agi : ـتُ je, ـتَ tu, ـَتْ elle, ـنَا nous, ـُوا ils.",
  },

  "ar-pronoms-sujets": {
    regle:
      "Les pronoms sujets (الضَّمَائِرُ الْمُنْفَصِلَةُ) sont treize en comptant les genres et le duel. Au singulier : أَنَا (je), أَنْتَ (tu, garçon), أَنْتِ (tu, fille), هُوَ (il), هِيَ (elle). Au duel : أَنْتُمَا (vous deux) et هُمَا (eux deux, elles deux). Au pluriel : نَحْنُ (nous), أَنْتُمْ (vous, garçons), أَنْتُنَّ (vous, filles), هُمْ (ils), هُنَّ (elles). À l'accompli, chacun a sa terminaison propre, sauf le duel de la troisième personne, qui se distingue selon le genre du verbe.",
    forme: [
      { nom: "Ils, elles (duel) à l'accompli", modele: "racine + ـَا (garçons) / ـَتَا (filles)", exemple: "[r:كَتَبَ][t:ا] · [r:كَتَبَ][t:تَا]" },
      { nom: "Vous (duel)", modele: "racine + soukoun + ـتُمَا", exemple: "[r:كَتَبْ][t:تُمَا]" },
      { nom: "Vous (pluriel)", modele: "ـتُمْ pour les garçons, ـتُنَّ pour les filles", exemple: "[r:كَتَبْ][t:تُمْ] · [r:كَتَبْ][t:تُنَّ]" },
      { nom: "Elles (pluriel)", modele: "racine + soukoun + ـنَ", exemple: "[r:كَتَبْ][t:نَ]" },
    ],
    usages: [
      { quand: "Le pronom sert à insister, ou à lever un doute", en: "[o:أَنَا] [r:كَتَبْ][t:تُ] الدَّرْسَ، لَا [o:هُوَ].", fr: "C'est moi qui ai écrit la leçon, pas lui." },
      { quand: "Le pronom disparaît quand le verbe suffit", en: "[r:ذَهَبْ][t:نَا] إِلَى الْمَسْجِدِ.", fr: "Nous sommes allés à la mosquée." },
      { quand: "Un groupe de filles", en: "[o:هُنَّ] [r:ذَهَبْ][t:نَ] إِلَى الْمَدْرَسَةِ.", fr: "Elles sont allées à l'école." },
    ],
    francais:
      "Le français n'a que six personnes et un « vous » qui sert à la fois pour le pluriel et la politesse. L'arabe distingue « tu » masculin de « tu » féminin, « vous » de « vous deux » et de « vous » féminin, et possède un duel (deux personnes). L'arabe n'a pas de vouvoiement de politesse dans la conjugaison : on dit « tu » même à une personne respectée, et on peut ajouter un titre. Enfin, le pronom sujet est souvent omis : le verbe porte déjà la personne.",
    pieges: [
      { faux: "[x:هُمْ كَتَبْنَ] الدَّرْسَ.", juste: "[o:هُمْ] [r:كَتَبُ][t:وا] الدَّرْسَ.", pourquoi: "ـنَ est la terminaison de « elles » : « ils » prend ـُوا." },
      { faux: "[x:أَنْتُمْ كَتَبْتُمَا] الدَّرْسَ.", juste: "[o:أَنْتُمَا] [r:كَتَبْ][t:تُمَا] الدَّرْسَ.", pourquoi: "ـتُمَا est la terminaison du duel : il va avec أَنْتُمَا et non avec أَنْتُمْ." },
    ],
    retenir: "Treize personnes : le mîm (ـمْ, ـمَا) pour les garçons ou le duel, le nûn chaddé (ـنَّ) pour les filles, et le pronom est souvent inutile.",
  },

  "ar-inaccompli": {
    regle:
      "L'inaccompli (الْمُضَارِعُ) exprime une action en cours, habituelle, ou une vérité générale ; il sert de présent. Il se forme avec un préfixe placé devant la racine : أَ (je), نَـ (nous), تَـ (tu, elle), يَـ (il). Le premier radical porte un soukoun, et la voyelle du deuxième (et du troisième) est propre à chaque verbe : damma pour يَكْتُبُ, kasra pour يَجْلِسُ, fatha pour يَفْتَحُ. À la fin, le verbe porte une damma (ـُ), signe de l'indicatif (الْمَرْفُوعُ).",
    forme: [
      { nom: "Je / nous", modele: "أَ + ـكْتُبُ · نَـ + ـكْتُبُ", exemple: "[a:أَ][r:كْتُبُ] · [a:نَ][r:كْتُبُ]" },
      { nom: "Il / elle (ou tu, garçon)", modele: "يَـ + ـكْتُبُ · تَـ + ـكْتُبُ", exemple: "[a:يَ][r:كْتُبُ] · [a:تَ][r:كْتُبُ]" },
      { nom: "La voyelle du milieu de la racine", modele: "ـُ, ـِ ou ـَ selon le verbe", exemple: "[a:يَ][r:كْتُبُ] · [a:يَ][r:جْلِسُ] · [a:يَ][r:فْتَحُ]" },
    ],
    usages: [
      { quand: "Une action qui se déroule maintenant", en: "[a:تَ][r:دْرُسُ] فَاطِمَةُ الْآنَ.", fr: "Fatima étudie maintenant." },
      { quand: "Une habitude", en: "[a:نَ][r:ذْهَبُ] إِلَى الْمَسْجِدِ كُلَّ يَوْمٍ.", fr: "Nous allons à la mosquée chaque jour." },
      { quand: "Un fait présenté sans précision de moment", en: "[a:يَ][r:شْرَبُ] الْوَلَدُ الْمَاءَ.", fr: "Le garçon boit de l'eau." },
    ],
    francais:
      "Le français a un présent d'un côté et un futur de l'autre. L'arabe n'a qu'une seule forme, l'inaccompli, qui n'exprime pas le temps mais l'inachevé : le contexte, ou une particule (سَـ), précise si c'est le présent ou l'avenir. Contrairement au français, le verbe de l'inaccompli met sa marque de personne au début (préfixe) et non à la fin ; la fin ne sert qu'au nombre, au genre et à la fonction du verbe dans la phrase.",
    pieges: [
      { faux: "[x:يَكْتَبُ] الْوَلَدُ.", juste: "[a:يَ][r:كْتُبُ] الْوَلَدُ.", pourquoi: "Avec كَتَبَ, la voyelle de la racine est une damma ; changer cette voyelle donne un autre mot." },
      { faux: "[x:أَنَا يَكْتُبُ] رِسَالَةً.", juste: "[o:أَنَا] [a:أَ][r:كْتُبُ] رِسَالَةً.", pourquoi: "Le préfixe doit s'accorder avec le pronom : « je » demande أَ, pas يَـ." },
    ],
    retenir: "Un préfixe (أ ن ت ي) devant la racine, une voyelle du milieu à apprendre avec chaque verbe, et une damma finale.",
  },

  "ar-negation-verbe": {
    regle:
      "Pour nier un verbe, on place une particule devant lui. Pour le présent, c'est لَا suivie de l'inaccompli, qui garde sa damma finale : لَا يَكْتُبُ. Pour le passé, c'est مَا suivie de l'accompli : مَا كَتَبَ. Ces deux particules ne modifient pas la forme du verbe. Elles se placent toujours immédiatement avant lui, et le sujet, s'il y en a un, vient après le verbe.",
    forme: [
      { nom: "Présent nié", modele: "لَا + inaccompli", exemple: "[a:لَا] [v:يَكْتُبُ]" },
      { nom: "Passé nié", modele: "مَا + accompli", exemple: "[a:مَا] [v:كَتَبَ]" },
    ],
    usages: [
      { quand: "Dire qu'on ne fait pas une habitude", en: "[a:لَا] [v:أَشْرَبُ] الْقَهْوَةَ.", fr: "Je ne bois pas de café." },
      { quand: "Dire qu'une action n'a pas eu lieu", en: "[a:مَا] [v:ذَهَبَ] الْوَلَدُ إِلَى الْمَدْرَسَةِ.", fr: "Le garçon n'est pas allé à l'école." },
      { quand: "Nier à « nous », au passé", en: "[a:مَا] [v:أَكَلْنَا] الطَّعَامَ.", fr: "Nous n'avons pas mangé le repas." },
    ],
    francais:
      "Le français nie en deux temps (« ne… pas ») autour du verbe. L'arabe n'utilise qu'une particule, placée avant le verbe, ce qui est plus économe. Pour le sens, le choix entre لَا et مَا suit le temps, comme en français on choisit entre « je ne mange pas » et « je n'ai pas mangé ». Dans les débuts, retiens cette règle simple ; d'autres particules plus fines (لَمْ, لَنْ) existent pour des nuances que tu verras ensuite.",
    pieges: [
      { faux: "[x:لَا كَتَبَ] الْوَلَدُ الدَّرْسَ.", juste: "[a:مَا] [v:كَتَبَ] الْوَلَدُ الدَّرْسَ.", pourquoi: "Pour nier un fait passé avec l'accompli, on utilise مَا. لَا devant un accompli ne s'emploie que dans des tournures particulières (souhait, prière, répétition)." },
      { faux: "[x:لَا يَكْتُبُ] الْوَلَدُ الدَّرْسَ أَمْسِ.", juste: "[a:مَا] [v:كَتَبَ] الْوَلَدُ الدَّرْسَ أَمْسِ.", pourquoi: "Avec أَمْسِ (hier), on parle du passé : on prend مَا + accompli, et non لَا + inaccompli." },
    ],
    retenir: "Présent : لَا + يَكْتُبُ. Passé : مَا + كَتَبَ. Le verbe ne change pas.",
  },

  "ar-imperatif": {
    regle:
      "L'impératif (الْأَمْرُ) donne un ordre à la deuxième personne. On part de l'inaccompli (تَكْتُبُ), on enlève le préfixe تَـ, on met un soukoun à la fin et on ajoute un alif de liaison devant : اُكْتُبْ. La voyelle de cet alif dépend du présent : damma si la voyelle de la racine est une damma (اُكْتُبْ), kasra dans les autres cas (اِجْلِسْ, اِفْتَحْ). L'alif de liaison ne se prononce qu'au début d'une phrase ; au milieu, il disparaît. La défense (النَّهْيُ) se forme avec لَا + inaccompli à l'apocopé : لَا تَكْتُبْ.",
    forme: [
      { nom: "Un garçon", modele: "اُ / اِ + racine + soukoun", exemple: "[m:اُ][r:كْتُبْ]" },
      { nom: "Une fille", modele: "… + ـِي", exemple: "[m:اُ][r:كْتُبِ][t:ي]" },
      { nom: "Deux personnes", modele: "… + ـَا", exemple: "[m:اُ][r:كْتُبَ][t:ا]" },
      { nom: "Plusieurs garçons", modele: "… + ـُوا", exemple: "[m:اُ][r:كْتُبُ][t:وا]" },
      { nom: "Plusieurs filles", modele: "… + ـْنَ", exemple: "[m:اُ][r:كْتُبْ][t:نَ]" },
    ],
    usages: [
      { quand: "Un ordre à un garçon", en: "[m:اِ][r:جْلِسْ] هُنَا.", fr: "Assieds-toi ici." },
      { quand: "Un ordre à plusieurs garçons", en: "[m:اِ][r:فْتَحُ][t:وا] الْكِتَابَ.", fr: "Ouvrez le livre." },
      { quand: "Défendre", en: "[a:لَا] [v:تَذْهَبِي] إِلَى السُّوقِ.", fr: "Ne va pas au marché (à une fille)." },
    ],
    francais:
      "En français, l'impératif a trois formes (« écris », « écrivons », « écrivez ») et la politesse passe par « vous ». L'arabe en a cinq, car il distingue le genre et le duel ; il n'a pas de « écrivons » (on le remplace par une autre tournure). Le français garde le verbe pour la défense (« n'écris pas »), alors que l'arabe change sa construction : l'ordre se forme avec l'alif de liaison, la défense reprend le préfixe تَـ.",
    pieges: [
      { faux: "[x:اِكْتُبْ] الدَّرْسَ.", juste: "[m:اُ][r:كْتُبِ] الدَّرْسَ.", pourquoi: "L'alif prend une damma, car le présent est تَكْتُبُ avec damma ; et le soukoun final devient une kasra devant الْـ." },
      { faux: "[x:لَا اُكْتُبْ] عَلَى الْجِدَارِ.", juste: "[a:لَا] [v:تَكْتُبْ] عَلَى الْجِدَارِ.", pourquoi: "La défense n'utilise pas l'alif de liaison : elle garde le préfixe تَـ et l'apocopé." },
    ],
    retenir: "Enlève le préfixe, ajoute اُ ou اِ devant et un soukoun derrière ; pour défendre, mets لَا + تَـ + soukoun.",
  },

  "ar-futur": {
    regle:
      "L'arabe forme le futur (الْمُسْتَقْبَلُ) en plaçant devant l'inaccompli la particule سَـ, collée au verbe, ou le mot سَوْفَ, séparé. Le verbe garde sa forme et sa damma finale : سَيَكْتُبُ ou سَوْفَ يَكْتُبُ. Selon l'usage classique, سَـ annonce un futur proche et سَوْفَ un futur plus éloigné ou plus solennel, mais dans la pratique les deux se valent souvent.",
    forme: [
      { nom: "Futur collé", modele: "سَـ + inaccompli", exemple: "[a:سَ][v:يَكْتُبُ]" },
      { nom: "Futur séparé", modele: "سَوْفَ + inaccompli", exemple: "[a:سَوْفَ] [v:يَكْتُبُ]" },
    ],
    usages: [
      { quand: "Un projet proche", en: "[a:سَ][v:أَزُورُ] جَدِّي غَدًا.", fr: "Je rendrai visite à mon grand-père demain." },
      { quand: "Une promesse, une annonce", en: "[a:سَوْفَ] [v:نَدْرُسُ] اللُّغَةَ الْعَرَبِيَّةَ.", fr: "Nous étudierons la langue arabe." },
      { quand: "Un fait à venir à la troisième personne féminine", en: "[a:سَ][v:تَفْتَحُ] الْمُعَلِّمَةُ الْبَابَ.", fr: "La maîtresse ouvrira la porte." },
    ],
    francais:
      "Le français a des terminaisons de futur (-rai, -ras) qui s'ajoutent à l'infinitif. L'arabe ne change pas le verbe : il préfère une petite particule. Le français peut aussi utiliser le présent pour l'avenir proche (« je pars demain ») : l'arabe le fait aussi, avec un adverbe comme غَدًا, mais la particule rend l'idée plus claire.",
    pieges: [
      { faux: "[x:سَ يَكْتُبُ] الْوَلَدُ.", juste: "[a:سَ][v:يَكْتُبُ] الْوَلَدُ.", pourquoi: "سَـ n'a pas d'espace : elle fait corps avec le verbe." },
      { faux: "[x:سَيَكْتُبَ] الْوَلَدُ.", juste: "[a:سَ][v:يَكْتُبُ] الْوَلَدُ.", pourquoi: "Après سَـ et سَوْفَ, la fin du verbe reste une damma ; la fatha est réservée à لَنْ et أَنْ." },
    ],
    retenir: "Futur = سَـ (collé) ou سَوْفَ (séparé) + inaccompli à la damma.",
  },

  "ar-lam-apocope": {
    regle:
      "لَمْ nie le passé, mais elle se place devant l'inaccompli, pas devant l'accompli. Elle met le verbe à l'apocopé (الْمَجْزُومُ) : la damma finale tombe et laisse un soukoun, comme dans لَمْ يَكْتُبْ. Devant un mot qui commence par الْـ, le soukoun devient une kasra pour éviter deux soukouns de suite : لَمْ يَكْتُبِ الدَّرْسَ. Le sens est « il n'a pas écrit », exactement comme مَا كَتَبَ, mais en plus soigné.",
    forme: [
      { nom: "Sans article", modele: "لَمْ + inaccompli sans damma finale", exemple: "[a:لَمْ] [v:يَكْتُبْ]" },
      { nom: "Devant الْـ", modele: "soukoun → kasra", exemple: "[a:لَمْ] [v:يَكْتُبِ] الْوَلَدُ" },
    ],
    usages: [
      { quand: "Dire qu'on n'a pas fait quelque chose", en: "[a:لَمْ] [v:أَذْهَبْ] إِلَى الْمَدْرَسَةِ.", fr: "Je ne suis pas allé à l'école." },
      { quand: "Raconter des faits niés", en: "[a:لَمْ] [v:تَدْرُسْ] فَاطِمَةُ.", fr: "Fatima n'a pas étudié." },
      { quand: "Nier à « nous »", en: "[a:لَمْ] [v:نَشْرَبِ] الْمَاءَ.", fr: "Nous n'avons pas bu l'eau." },
    ],
    francais:
      "Le français nie le passé avec l'auxiliaire (« je n'ai pas écrit »), en gardant le participe passé. L'arabe fait l'inverse : il prend un verbe de présent (inaccompli), le débarrasse de sa damma, et la particule fait basculer le sens dans le passé. Cela surprend au début : on traduit par un passé, mais le verbe a la forme d'un présent.",
    pieges: [
      { faux: "[x:لَمْ كَتَبَ] الْوَلَدُ.", juste: "[a:لَمْ] [v:يَكْتُبِ] الْوَلَدُ.", pourquoi: "Après لَمْ, l'accompli est impossible : il faut l'inaccompli apocopé." },
      { faux: "[x:لَمْ يَكْتُبُ] الْوَلَدُ.", juste: "[a:لَمْ] [v:يَكْتُبِ] الْوَلَدُ.", pourquoi: "Garder la damma ne convient pas : la particule doit la remplacer par un soukoun (ici une kasra, car الْـ suit)." },
    ],
    retenir: "لَمْ + inaccompli apocopé (soukoun final, ou kasra devant الْـ) = passé nié.",
  },

  "ar-lan-subjonctif": {
    regle:
      "لَنْ nie le futur. Elle se place devant l'inaccompli et le met au subjonctif (الْمَنْصُوبُ) : la damma finale devient une fatha, comme dans لَنْ يَكْتُبَ. Le sens est « il n'écrira pas », avec l'idée d'un refus ferme, d'une impossibilité. C'est le contraire exact de سَيَكْتُبُ. Les autres personnes suivent le même schéma : لَنْ أَكْتُبَ, لَنْ تَكْتُبَ, لَنْ نَكْتُبَ.",
    forme: [
      { nom: "Le futur nié", modele: "لَنْ + inaccompli à la fatha finale", exemple: "[a:لَنْ] [v:يَكْتُبَ]" },
      { nom: "Devant الْـ", modele: "pas de changement : la fatha reste", exemple: "[a:لَنْ] [v:يَكْتُبَ] الْوَلَدُ الدَّرْسَ" },
    ],
    usages: [
      { quand: "Une décision ferme", en: "[a:لَنْ] [v:أَتْرُكَ] الصَّلَاةَ.", fr: "Je n'abandonnerai pas la prière." },
      { quand: "Un refus", en: "[a:لَنْ] [v:نَجْلِسَ] هُنَا.", fr: "Nous ne nous assiérons pas ici." },
      { quand: "Une prévision négative", en: "[a:لَنْ] [v:تَفْتَحَ] فَاطِمَةُ الْبَابَ.", fr: "Fatima n'ouvrira pas la porte." },
    ],
    francais:
      "Le français nie le futur comme le reste : « il n'écrira pas ». L'arabe utilise une particule spéciale, qui exprime plus qu'une simple négation du futur : elle marque l'assurance que la chose n'arrivera pas. Un petit truc pour la distinguer de لَمْ : لَنْ regarde vers l'avant (fatha), لَمْ vers l'arrière (soukoun).",
    pieges: [
      { faux: "[x:لَنْ يَكْتُبْ] الْوَلَدُ.", juste: "[a:لَنْ] [v:يَكْتُبَ] الْوَلَدُ.", pourquoi: "Après لَنْ, la fin du verbe est une fatha. Le soukoun est la voyelle de لَمْ." },
      { faux: "[x:لَنْ سَيَكْتُبُ] الْوَلَدُ.", juste: "[a:لَنْ] [v:يَكْتُبَ] الْوَلَدُ.", pourquoi: "لَنْ contient déjà l'idée de futur : on n'ajoute pas سَـ." },
    ],
    retenir: "لَنْ + inaccompli à la fatha = futur nié.",
  },

  "ar-kana-passe": {
    regle:
      "كَانَ (il était) est un verbe qui, devant un autre verbe, sert à placer l'action dans le passé. Suivi de l'inaccompli, il donne l'imparfait : une action qui durait ou qui se répétait (كَانَ يَكْتُبُ, « il écrivait »). Suivi de قَدْ et de l'accompli, il donne le plus-que-parfait : une action déjà terminée avant une autre (كَانَ قَدْ كَتَبَ, « il avait écrit »). كَانَ se conjugue à l'accompli et s'accorde avec le sujet : كَانَتْ, كُنْتُ, كُنَّا, كَانُوا. Devant les terminaisons à soukoun (ـتُ, ـنَا), sa voyelle longue s'abrège : كُنْتُ, كُنَّا.",
    forme: [
      { nom: "L'imparfait", modele: "كَانَ + inaccompli", exemple: "[a:كَانَ] [v:يَكْتُبُ]" },
      { nom: "Le plus-que-parfait", modele: "كَانَ + قَدْ + accompli", exemple: "[a:كَانَ] [a:قَدْ] [v:كَتَبَ]" },
      { nom: "كَانَ à la première personne", modele: "كُنْتُ (je), كُنَّا (nous)", exemple: "[a:كُنْتُ] [v:أَكْتُبُ] · [a:كُنَّا] [v:نَكْتُبُ]" },
    ],
    usages: [
      { quand: "Une habitude passée", en: "[a:كَانَ] [v:يَذْهَبُ] إِلَى الْمَسْجِدِ كُلَّ يَوْمٍ.", fr: "Il allait à la mosquée chaque jour." },
      { quand: "Une action qui durait", en: "[a:كَانَتْ] فَاطِمَةُ [v:تَدْرُسُ].", fr: "Fatima étudiait." },
      { quand: "Une action antérieure à une autre", en: "[a:كُنَّا] [a:قَدْ] [v:وَصَلْنَا] قَبْلَ الصَّلَاةِ.", fr: "Nous étions déjà arrivés avant la prière." },
    ],
    francais:
      "Le français a un imparfait (« il écrivait ») et un plus-que-parfait (« il avait écrit ») avec des formes propres. L'arabe les construit avec deux verbes : le premier (كَانَ) indique le passé, le second (l'action) la manière. Il ressemble à « il était en train d'écrire », sauf qu'en arabe cette construction est la façon normale de s'exprimer. Le français a aussi une distinction entre passé simple et imparfait : l'arabe utilise l'accompli simple pour l'un, كَانَ + inaccompli pour l'autre.",
    pieges: [
      { faux: "[x:كَانَ كَتَبَ] الرِّسَالَةَ.", juste: "[a:كَانَ] [a:قَدْ] [v:كَتَبَ] الرِّسَالَةَ.", pourquoi: "Pour le plus-que-parfait, on place قَدْ entre كَانَ et l'accompli : c'est la forme normale, que l'on apprend d'abord." },
      { faux: "[x:كُنْتُ يَكْتُبُ] الدَّرْسَ.", juste: "[a:كُنْتُ] [v:أَكْتُبُ] الدَّرْسَ.", pourquoi: "Les deux verbes doivent s'accorder avec « je » : كُنْتُ, puis le préfixe أَ." },
    ],
    retenir: "كَانَ + présent = il écrivait ; كَانَ قَدْ + accompli = il avait écrit.",
  },

  "ar-duel-pluriel-verbe": {
    regle:
      "À l'inaccompli, le nombre se marque à la fin du verbe : ـَانِ pour le duel (يَكْتُبَانِ, تَكْتُبَانِ), ـُونَ pour le pluriel masculin (يَكْتُبُونَ, تَكْتُبُونَ), ـْنَ pour le pluriel féminin (يَكْتُبْنَ, تَكْتُبْنَ), et ـِينَ pour « tu » féminin (تَكْتُبِينَ). Après لَمْ, لَنْ et d'autres particules, les terminaisons en nûn ـَانِ, ـُونَ et ـِينَ perdent leur nûn : لَمْ يَكْتُبَا, لَمْ يَكْتُبُوا, لَمْ تَكْتُبِي. Le nûn du féminin pluriel, ـْنَ, ne tombe jamais.",
    forme: [
      { nom: "Duel (il, elle, vous)", modele: "ـَانِ avec يَـ ou تَـ", exemple: "[a:يَ][r:كْتُبَ][t:انِ] · [a:تَ][r:كْتُبَ][t:انِ]" },
      { nom: "Pluriel masculin", modele: "ـُونَ", exemple: "[a:يَ][r:كْتُبُ][t:ونَ] · [a:تَ][r:كْتُبُ][t:ونَ]" },
      { nom: "Pluriel féminin", modele: "ـْنَ", exemple: "[a:يَ][r:كْتُبْ][t:نَ] · [a:تَ][r:كْتُبْ][t:نَ]" },
      { nom: "« Tu » féminin", modele: "ـِينَ", exemple: "[a:تَ][r:كْتُبِ][t:ينَ]" },
      { nom: "Après لَمْ ou لَنْ", modele: "le nûn tombe", exemple: "[a:لَمْ] [v:يَكْتُبَا] · [a:لَنْ] [v:يَكْتُبُوا] · [a:لَمْ] [v:تَكْتُبِي]" },
    ],
    usages: [
      { quand: "Le duel avec un sujet au duel", en: "الْبِنْتَانِ [a:تَ][r:كْتُبَ][t:انِ] رِسَالَةً.", fr: "Les deux filles écrivent une lettre." },
      { quand: "Un groupe de garçons", en: "الطُّلَّابُ [a:يَ][r:ذْهَبُ][t:ونَ] إِلَى الْمَدْرَسَةِ.", fr: "Les élèves vont à l'école." },
      { quand: "Un groupe de filles, à la négation", en: "الْبَنَاتُ [a:لَمْ] [v:يَذْهَبْنَ] إِلَى السُّوقِ.", fr: "Les filles ne sont pas allées au marché." },
    ],
    francais:
      "Le français distingue singulier et pluriel, et n'a pas de duel. En arabe, deux personnes ont leur forme propre, différente de celle de « plusieurs ». Autre contraste : le français ne distingue pas le genre au pluriel du verbe (« ils écrivent », « elles écrivent »), alors que l'arabe le fait (يَكْتُبُونَ, يَكْتُبْنَ). Ne cherche pas d'équivalent au nûn qui tombe : c'est un phénomène propre à l'arabe, qui révèle le mode du verbe.",
    pieges: [
      { faux: "[x:لَمْ يَكْتُبُونَ] الدَّرْسَ.", juste: "الْأَوْلَادُ [a:لَمْ] [v:يَكْتُبُوا] الدَّرْسَ.", pourquoi: "Après لَمْ, le nûn de ـُونَ tombe : seul le wâw et l'alif muet restent." },
      { faux: "الْوَلَدَانِ [x:لَمْ يَكْتُبْ] الدَّرْسَ.", juste: "الْوَلَدَانِ [a:لَمْ] [v:يَكْتُبَا] الدَّرْسَ.", pourquoi: "Quand le sujet est placé avant le verbe, le verbe s'accorde en nombre : il porte le duel sans nûn (ـَا). Placé après le verbe, le sujet laisse le verbe au singulier : لَمْ يَكْتُبِ الْوَلَدَانِ الدَّرْسَ." },
    ],
    retenir: "Le duel ـَانِ, le pluriel ـُونَ, la fille ـِينَ : le nûn tombe après لَمْ et لَنْ ; le nûn du féminin pluriel (ـْنَ) reste.",
  },
};
