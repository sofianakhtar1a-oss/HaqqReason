# Consignes : le vocabulaire arabe du Truchement

Le Truchement est le module du site HaqqReason où des **francophones apprennent une langue**. Sa maison
de l'arabe enseigne l'**arabe littéraire moderne** (al-fuṣḥā), celui des livres, des journaux et de la
religion. Chaque thème de vocabulaire est une liste de mots que l'élève découvre, écoute (voix du
navigateur), puis révise en séances (cartes, QCM, écriture, texte à trous). Ce que tu écris est
exactement ce que verront les élèves : **la moindre haraka fausse s'apprend de travers**.

## Le fichier d'un thème

Un fichier `src/lib/langues/arabe/themes/<fichier>.ts` par thème (le nom de fichier, l'export, l'id, le
nom et l'icône te sont donnés) :

```ts
/* Le Truchement : thème « Les animaux » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ANIMAUX = themeAr(
  "animaux",
  "Les animaux",
  "Animaux domestiques, sauvages et marins, et leurs petits.",
  "PawPrint",
  `
كَلْبٌ | chien | n | A1 | kalb | كِلَابٌ | الْكَلْبُ يَحْرُسُ الْبَيْتَ. | Le chien garde la maison.
قِطَّةٌ | chatte, chat | n | A1 | qiṭṭa | قِطَطٌ | تَنَامُ الْقِطَّةُ عَلَى الْكُرْسِيِّ. | La chatte dort sur la chaise.
أَكَلَ | manger | v | A1 | akala | يَأْكُلُ · أَكْلٌ | أَكَلَ الْوَلَدُ تُفَّاحَةً. | Le garçon a mangé une pomme.
كَبِيرٌ | grand | adj | A1 | kabīr | كَبِيرَةٌ · كِبَارٌ | هٰذَا بَيْتٌ كَبِيرٌ. | C'est une grande maison.
`,
);
```

Une ligne par mot, huit champs séparés par « | » :

1. **arabe** : le mot, **entièrement vocalisé** (voir plus bas).
2. **français** : le sens, naturel et exact ; plusieurs sens séparés par des virgules (le plus courant d'abord).
3. **nature** : `n` nom · `v` verbe · `adj` adjectif · `adv` adverbe · `expr` expression · `prep`
   préposition · `pron` pronom · `conj` conjonction · `det` déterminant ou mot-outil.
4. **niveau** : `A1` `A2` `B1` `B2` `C1` `C2` (A1 : les mots de tous les jours ; C2 : rares, soutenus).
5. **translittération** de la forme de pause (sans désinence), selon le tableau plus bas. Elle sert
   d'identifiant : deux mots d'un même thème ne peuvent pas avoir la même.
6. **formes** :
   - nom → son pluriel, vocalisé (`كِلَابٌ`) ; deux pluriels courants : `أَنْهُرٌ · أَنْهَارٌ` ;
   - verbe → l'inaccompli (présent) à la 3e personne du masculin singulier, puis le nom d'action (maṣdar) :
     `يَكْتُبُ · كِتَابَةٌ` ;
   - adjectif → féminin, puis pluriel : `كَبِيرَةٌ · كِبَارٌ` ;
   - `-` s'il n'y a rien d'utile (mot-outil, expression, nom sans pluriel).
7. **exemple arabe** : une courte phrase naturelle (4 à 10 mots ; plus courte en A1-A2) qui emploie le
   mot (fléchi si besoin), **entièrement vocalisée avec ses désinences** (iʿrāb). Elle finit par `.` `؟`
   ou `!` ; la virgule arabe est `،`. Pas de chiffres : les nombres s'écrivent en lettres.
8. **exemple français** : sa traduction, naturelle.

Entre 40 et 50 mots par thème (30 au minimum), du plus courant au plus rare, avec des niveaux qui
suivent le sujet (un thème de base est surtout A1-A2 ; un thème d'idées surtout B2-C2).

## Les harakat : chaque lettre porte sa voyelle

- Chaque lettre porte fatha `َ` damma `ُ` kasra `ِ` ou soukoun `ْ` ; une lettre doublée porte la chadda
  **et** sa voyelle (`سَيَّارَةٌ`) ; la dernière lettre porte sa désinence (`كِتَابٌ`, `كِتَابًا`, `كِتَابٍ`).
- Ne portent rien : l'alif de prolongation (`كِتَابٌ`), le wâw et le yâ de prolongation (`نُورٌ`, `كَبِيرٌ`),
  l'alif maqsûra (`عَلَى`), l'alif muet après le wâw du pluriel (`كَتَبُوا`), l'alif de liaison.
- L'article : devant une lettre lunaire, `الْ` (lâm avec soukoun : `الْقَمَرُ`) ; devant une lettre
  solaire (ت ث د ذ ر ز س ش ص ض ط ظ ل ن), le lâm ne porte rien et la lettre suivante prend la chadda :
  `الشَّمْسُ`, `النَّاسُ`.
- Hamza : sur son support correct (`أَ` `إِ` `ؤُ` `ئِ` `ء`) et vocalisée (`سَأَلَ`, `مَسْؤُولٌ`, `بِئْرٌ`).
  Madda : `آ` (`قُرْآنٌ`). Diphtongues : `بَيْتٌ`, `يَوْمٌ` (soukoun sur le yâ ou le wâw).
- Tanwîn de l'accusatif : sur la lettre avant l'alif (`كِتَابًا`), sauf après tâ marbûta (`مَدْرَسَةً`) et
  hamza précédée d'alif (`مَاءً`).
- Noms : au singulier **indéfini, au nominatif, avec tanwîn** (`كِتَابٌ`). Un mot toujours défini garde
  l'article (`اللّٰهُ`, `الْقُرْآنُ`, `الْيَوْمَ` « aujourd'hui »). Noms diptotes sans tanwîn : `أَحْمَرُ`,
  `مَسَاجِدُ`, `أَصْدِقَاءُ`.
- Verbes : à l'accompli, 3e personne du masculin singulier (`كَتَبَ`, `قَالَ`, `اِسْتَخْرَجَ` — l'alif
  initial des formes VII à X peut porter une kasra `اِ`).
- Adjectifs : masculin singulier indéfini (`جَمِيلٌ`).

Deux soukouns ne se suivent jamais : un mot qui finit par un soukoun, devant un mot qui commence par
l'alif de liaison (l'article `الْ`, `اِسْمٌ`, `اِبْنٌ`…), prend une voyelle : `كَتَبَتِ الْبِنْتُ`,
`مِنَ الْبَيْتِ` (fatha pour مِنْ), `عَنِ الْأَمْرِ`, `هَلِ الْكِتَابُ…` (kasra pour les autres) ; le wâw du pluriel
prend une damma : `كَتَبُوا الدَّرْسَ`. Le contrôleur le vérifie.

Dans l'exemple, l'iʿrāb doit être juste : sujet et prédicat au nominatif, complément d'objet à
l'accusatif, après une préposition ou en annexion (iḍāfa) au génitif, verbe au subjonctif après `أَنْ`
`لَنْ` `كَيْ`, à l'apocopé après `لَمْ` et `لَا` de l'interdiction, accords en genre et en nombre (un pluriel
de choses s'accorde au féminin singulier).

## La translittération

| arabe | lettres | arabe | lettres | arabe | lettres |
| --- | --- | --- | --- | --- | --- |
| ء | ʾ | ر | r | ف | f |
| ب | b | ز | z | ق | q |
| ت | t | س | s | ك | k |
| ث | th | ش | sh | ل | l |
| ج | j | ص | ṣ | م | m |
| ح | ḥ | ض | ḍ | ن | n |
| خ | kh | ط | ṭ | ه | h |
| د | d | ظ | ẓ | و | w (ū) |
| ذ | dh | ع | ʿ | ي | y (ī) |
| | | غ | gh | | |

Voyelles brèves a i u ; longues ā ī ū ; lettre doublée écrite deux fois (`sayyāra`) ; tâ marbûta → `a`
(`madrasa`) ; article `al-` ; assimilation solaire écrite (`ash-shams`) ; pas de hamza au tout début
(`akala`, `islām`). Forme de pause : sans désinence (`kitāb`, pas `kitābun`) ; les verbes s'écrivent
entiers (`kataba`).

## Ce qui ne va pas dans un thème

- Les mots dialectaux, l'arabe de rue, les emprunts quand un mot arabe courant existe.
- Les exemples lourds, ambigus, ou qui ne montrent pas le sens du mot.
- Tout ce qui heurterait des musulmans pratiquants (alcool, porc, jeux d'argent présentés positivement,
  vulgarité) : le site est un site islamique.
- Les doublons dans un même thème.

## Vérifier avant de rendre

1. `npx tsx scripts/langues/arabe/vocabulaire/valider.mts <fichier.ts>` : à relancer jusqu'à
   « Tout est bon. » (il vérifie le format, la vocalisation lettre par lettre, la translittération).
2. Le contrôleur ne voit pas tout : **relis chaque ligne deux fois**, harakat par harakat, et chaque
   exemple pour son iʿrāb. Au moindre doute sur un mot ou une vocalisation, choisis un autre mot.
