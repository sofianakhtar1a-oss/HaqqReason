# Consignes : les dictées arabes du Truchement

Le Truchement est le module du site HaqqReason où des **francophones apprennent les langues**. Sa
maison de l'arabe propose des dictées : une phrase arabe est lue par la voix du navigateur, l'élève
l'écrit au clavier arabe, puis voit chaque mot juste, presque juste (hamza mal placée, tāʾ marbūṭa
pour hāʾ…), oublié ou en trop, et la traduction. Il y a **20 dictées par niveau** (A1 à C2),
numérotées de 1 à 20, du plus facile au plus difficile. Ce que tu écris est exactement ce qu'il
entendra et ce qu'il verra à la correction : un arabe standard (fuṣḥā) **entièrement vocalisé**.

La correction compare les **lettres** (les harakat ne comptent pas, l'élève peut ne pas les taper),
mais affiche ton texte vocalisé : chaque mot doit donc porter toutes ses harakat, justes.

## Le format

Un fichier par niveau : `scripts/langues/arabe/dictees/sortie/<niveau>.json`

```json
{
  "niveau": "A1",
  "dictees": [
    {
      "n": 1,
      "titre": "Ma famille",
      "piege": "« مَدْرَسَةٌ » finit par une tāʾ marbūṭa (ة) : elle se prononce « a » en pause, mais s'écrit avec ses deux points.",
      "phrases": [
        { "ar": "أُسْرَتِي صَغِيرَةٌ وَسَعِيدَةٌ.", "fr": "Ma famille est petite et heureuse." }
      ]
    }
  ]
}
```

- `n` : de 1 à 20, dans l'ordre, du plus simple au plus exigeant du niveau.
- `titre` : le sujet, en français, en 1 à 5 mots, sans point final.
- `piege` : **une** phrase en français (180 caractères au plus) qui signale la difficulté
  d'écriture principale de la dictée, en citant entre « » au moins un mot arabe **qui figure dans
  la dictée** (vocalisé comme dans la dictée).
- `phrases` : **exactement 8 phrases** qui forment un petit texte suivi sur le sujet (un récit, une
  description, une lettre…), pas une liste de phrases sans lien. Chaque phrase : `ar` (l'arabe
  dicté, vocalisé) et `fr` (sa traduction française naturelle et fidèle, ponctuation française).

## Les pièges de l'écriture arabe

Chaque dictée en travaille un ou deux, et le `piege` le nomme. Varie-les sur les 20 dictées :

- la **hamza** et son support : أَ / إِ en début de mot, سَأَلَ, يَسْأَلُ, سُؤَالٌ, مَسَائِلُ, بِئْرٌ, شَيْءٌ, جَاءَ ;
- la **tāʾ marbūṭa** (ة) et le hāʾ (ه) : مَدْرَسَةٌ / كِتَابُهُ ; la tāʾ ouverte (ت) des verbes : كَتَبَتْ ;
- l'**alif maqṣūra** (ى) et le yāʾ (ي) : عَلَى، مُوسَى، مُسْتَشْفَى / فِي، الَّذِي ;
- l'**article** devant les lettres solaires (on écrit le lām qu'on n'entend pas) : الشَّمْسُ، النُّورُ ;
- l'**alif de liaison** (hamzat al-waṣl) qu'on écrit sans l'entendre : ابْنُ عَمِّي، اسْمُهُ، اجْتَمَعَ ;
- l'**alif du tanwīn** : كِتَابًا، مَاءً (sans alif après ة et après ء précédé d'alif) ;
- l'**alif après le wāw du pluriel** (alif fāriqa) : ذَهَبُوا، لَمْ يَكْتُبُوا ;
- les **voyelles longues** (ا و ي) qu'on entend et les brèves qu'on n'écrit pas : كَتَبَ / كَاتِبٌ ;
- les **lettres voisines** que l'oreille française confond : س/ص، ت/ط، د/ض، ذ/ز/ظ، ح/ه، ع/ء، ق/ك، ث/س، غ/ر ;
- la **chadda** (lettre doublée, écrite une seule fois) : مُدَرِّسٌ ;
- les mots où l'on n'écrit pas tout ce qu'on entend : هَذَا، هَذِهِ، ذَلِكَ، لَكِنَّ، اللَّهُ (alif suscrit).

## L'arabe dicté

| Niveau | Mots par phrase | Mots par dictée | Langue |
|---|---|---|---|
| A1 | 3 à 7 | 30 à 50 | phrases nominales, présent (inaccompli), أَنَا/هُوَ/هِيَ، possessifs, prépositions courantes, vocabulaire très courant |
| A2 | 4 à 9 | 40 à 65 | accompli (passé), سَـ/سَوْفَ, comparatif (أَكْبَرُ مِنْ), nombres en lettres, لَمْ/لَنْ |
| B1 | 5 à 11 | 55 à 80 | subordonnées (أَنْ، لِأَنَّ، عِنْدَمَا، الَّذِي), كَانَ et ses sœurs, إِنَّ et ses sœurs, passif simple |
| B2 | 6 à 12 | 60 à 90 | formes dérivées (II à X), maṣdar, participes, conditionnel (إِذَا، لَوْ), style soutenu courant |
| C1 | 6 à 13 | 65 à 95 | vocabulaire précis, phrases longues bien liées (حَيْثُ، إِذْ، بَيْنَمَا), registre de presse ou d'essai |
| C2 | 7 à 14 | 70 à 100 | prose littéraire ou classique, vocabulaire rare et exact, tournures élégantes |

Un « mot » est ce qui est entre deux espaces (وَذَهَبَ compte pour un mot).

Pour qu'une dictée soit juste, seuls ces signes sont permis : les lettres arabes, les harakat,
l'espace, la virgule arabe `،`, et un seul signe final : `.` ou `؟` ou `!`. Donc :

- **pas de chiffres** : les nombres s'écrivent en lettres (ثَلَاثَةُ أَيَّامٍ) ;
- **pas de guillemets**, de tirets, de deux-points, de parenthèses, de lettres latines ni de tatwīl (ـ) ;
- **pas de nom de personne** : أَخِي، جَارُنَا، الْمُعَلِّمَةُ، الرَّجُلُ الْعَجُوزُ ; seuls sont permis les
  pays, les villes connues (مَكَّةُ، الْقَاهِرَةُ، بَارِيسُ), les jours, les mois, les langues ;
- **toutes les harakat**, sur chaque lettre (voir plus bas), justes selon la grammaire (iʿrāb) ;
- jamais deux soukouns qui se suivent d'un mot à l'autre : كَتَبَتِ الْبِنْتُ (et non كَتَبَتْ الْبِنْتُ), مِنَ
  الْبَيْتِ, عَنِ الدَّرْسِ, هُمُ الطُّلَّابُ ;
- pas deux fois la même phrase dans le niveau.

## La vocalisation (comme dans le vocabulaire du module)

- Chaque lettre porte sa haraka (fatha, damma, kasra, soukoun ou chadda + voyelle), **dernière
  lettre comprise** (désinence : الْكِتَابُ، فِي الْبَيْتِ، رَأَيْتُ وَلَدًا).
- Sans haraka : l'alif de prolongation (كِتَابٌ), le wāw et le yāʾ de prolongation (نُورٌ، كَبِيرٌ),
  l'alif maqṣūra (عَلَى), l'alif de liaison (ابْنٌ ou اِبْنٌ en tête de phrase), le lām de l'article
  devant une lettre solaire (الشَّمْسُ), l'alif après le wāw du pluriel (ذَهَبُوا).
- L'article devant une lettre lunaire porte un soukoun : الْقَمَرُ.

Les 20 sujets sont variés (famille, école, maison, ville, marché, nature, saisons, voyage,
métiers, santé, sciences, mosquée et fêtes, cuisine, animaux, technologie, histoire, société…) et
adaptés au niveau. Contenu sain et familial : pas d'alcool, pas de relation amoureuse, pas de
violence, pas de jeux d'argent, pas de sujet religieux polémique, rien sur le poids ou les régimes.
Les sujets religieux restent simples et respectueux (la prière, le Ramadan, l'Aïd, la mosquée).

## Le contrôle

`npx tsx scripts/langues/arabe/dictees/valider.mts <niveau>` (depuis /home/claude/haqqreason)
doit finir sur « 0 problème(s) ». Il vérifie le format, les 20 dictées de 8 phrases, les longueurs,
les signes permis, les harakat, les soukouns qui se suivent, le piège et les doublons.
Relis ensuite toi-même l'arabe (iʿrāb, hamzas, accords) : le contrôle ne voit pas les fautes de
grammaire.

## Les dictées longues

À côté des 20 dictées courtes, chaque niveau a **10 dictées longues** : un **vrai texte suivi de
15 phrases** (un récit, une lettre, un portrait, une scène, un petit article), où chaque phrase
s'enchaîne avec la précédente. L'élève peut le réécouter en entier, plus lentement, ou morceau par
morceau : c'est un entraînement d'endurance, plus proche d'une vraie dictée scolaire.

- Fichier : `scripts/langues/arabe/dictees/sortie/longues/<niveau>.json`, même format que les
  courtes (`niveau`, `dictees` avec `n` de 1 à 10, `titre`, `piege`, `phrases`), mais **15 phrases**
  par dictée.
- Les phrases gardent les longueurs du niveau ; le total de la dictée va de : A1 56 à 94 mots,
  A2 75 à 122, B1 103 à 150, B2 112 à 169, C1 122 à 178, C2 131 à 188.
- Un seul sujet et un seul fil du début à la fin (des personnages, des lieux, un moment) ; des
  liaisons naturelles d'une phrase à l'autre (ثُمَّ، بَعْدَ ذَلِكَ، لِذَلِكَ، وَلَكِنَّ، عِنْدَئِذٍ…).
- Sujets variés, différents des dictées courtes ; **aucune phrase reprise** d'une dictée courte
  (le contrôle la refuse).
- Contrôle : `npx tsx scripts/langues/arabe/dictees/valider.mts --longues <niveau>` doit finir sur
  « 0 problème(s) ».
