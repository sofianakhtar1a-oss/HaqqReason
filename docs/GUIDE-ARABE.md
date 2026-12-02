# La maison de l'arabe

Le module des langues s'ouvre maintenant sur un choix (`/langues`) : **l'anglais** (`/langues/anglais`,
tout ce qui existait, rien n'a changé) ou **l'arabe** (`/langues/arabe`). Les anciens liens vers
`/langues#…` mènent toujours au bon endroit. La dernière langue ouverte est proposée en premier.

## Ce que l'arabe propose

- **Aujourd'hui** : le mot du jour vocalisé, l'objectif du jour, la série, l'avancée dans l'alphabet.
- **Alphabet** : un parcours en 8 étapes, la fiche de chaque lettre (ses quatre formes, son son, des
  mots, les lettres à ne pas confondre), les signes (harakat, soukoun, chadda, tanwîn…), un quiz, les
  paires qui trompent l'oreille, et **la bouche en coupe** : une animation de la langue, du palais, des
  lèvres et de la gorge pour chaque lettre, avec ses makhârij et ses sifât.
- **Vocabulaire** : 1 690 mots entièrement vocalisés en 36 thèmes, avec translittération, pluriels et
  exemples ; séances, cartes mémoire, écoute.
- **Écouter** : 120 dictées (20 par niveau, de A1 à C2), corrigées mot à mot ; les vidéos et les sons en
  arabe deviennent des leçons (sous-titres de droite à gauche, chaque mot traduit d'un toucher).
- **Lire** : 10 histoires vocalisées, chaque mot traduit d'un toucher, chaque phrase lue à voix haute.
- **Dictionnaire** : les mots arabes rangés, révisés à part de ceux de l'anglais.
- **Règles** : 30 leçons de conjugaison et 30 de grammaire (A1 → C2), avec cours, défi et
  entraînement ; examens, test de niveau, carnet d'erreurs ; **le conjugueur** (67 verbes, toutes les
  personnes, tous les temps, le passif).

Les progrès de l'arabe sont rangés à part de ceux de l'anglais et te suivent sur tes appareils.

## Écrire en arabe

Un **clavier arabe à l'écran** s'ouvre sous chaque champ (dictées, exercices, séances) : pas besoin
d'installer un clavier. Les **harakat sont facultatives** : seules les lettres sont corrigées. Une hamza
mal placée, un ة pour un ه ou un ى pour un ي comptent comme « presque ».

## Les voix

L'écoute utilise la voix arabe de l'appareil. S'il n'en a pas, le site explique comment l'ajouter
(Android, iPhone, Windows, Mac) ; tout le reste fonctionne sans.

## Ajouter du contenu (pour plus tard)

Chaque contenu a sa chaîne dans `scripts/langues/arabe/` : des consignes (`CONSIGNES.md`), un contrôle
(`valider.mts`, qui vérifie aussi que chaque mot porte ses harakat) et une construction
(`construire.mts`).

- Dictées : `npx tsx scripts/langues/arabe/dictees/construire.mts`
- Histoires : `npx tsx scripts/langues/arabe/histoires/construire.mts`
- Vocabulaire et leçons : `scripts/langues/arabe/vocabulaire/` et `scripts/langues/arabe/regles/`

Les vérifications : `npm run test:arabe`.

## À savoir

- Les PDF se lisent en anglais ou en français (la maison de l'arabe propose ses histoires) ; la lecture
  des PDF en arabe viendra à part.
- Les contenus arabes ont été relus phrase par phrase, mais une relecture par un arabophone reste
  utile pour quelques tournures rares (noms propres, vocabulaire technique des histoires C1-C2).
