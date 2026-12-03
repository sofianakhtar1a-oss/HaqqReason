# Consignes, deuxième série (lots 17 à 40) : tous les sens restants

Ces consignes **complètent** `CONSIGNES.md` (Tâche B) et `scripts/langues/arabe/vocabulaire/CONSIGNES.md`,
à lire en entier d'abord. Ce qui change :

- Le vocabulaire arabe compte maintenant **10 725 mots** : ils sont tous dans `tous-les-mots.tsv`
  (identifiant, arabe, sans harakat, français, nature, niveau, thème). C'est **ce fichier** qu'il faut
  fouiller (`grep` sur la colonne sans harakat, et sur le sens français) pour savoir si un sens est déjà
  couvert ; `existants.tsv` ne suffit plus. Regarde aussi les autres `nouveaux/NN.txt` déjà écrits.
- L'utilisateur veut **tous** les mots : écris un mot arabe pour **chaque** sens candidat qui a un
  équivalent en arabe littéraire (au besoin une courte expression : « s'occuper de » → `اِعْتَنَى بِـ`,
  « bien s'entendre avec » → `اِنْسَجَمَ مَعَ`). Vise au moins **85 %** des sens de ton lot.
- Ne saute un sens que s'il est **déjà couvert** (même sens par un mot déjà là), s'il n'a **aucun**
  équivalent arabe (pure nuance anglaise, jeu de mots), s'il est vulgaire ou grossier, ou s'il fait
  doublon dans ton propre fichier. Les mots du dictionnaire liés à des interdits (vin, alcool, porc,
  jeux d'argent, casino…) **s'écrivent** : ce sont des mots de la langue (plusieurs sont dans le
  Coran : `خَمْرٌ`, `خِنْزِيرٌ`, `مَيْسِرٌ`), avec un exemple neutre ou de contexte musulman.
- Ton lot a environ **350 sens**. Contrôle : `npx tsx scripts/langues/arabe/unifie/valider.mts nouveaux NN`
  doit finir sur « 0 problème(s) ». Un doublon signalé (mot déjà là) : retire ta ligne, sauf si le sens
  est vraiment différent (alors précise-le dans le français).
- **Noms d'animaux, de plantes, d'objets, d'instruments, de genres artistiques, de termes techniques** :
  ils ont presque toujours un nom arabe établi (al-Mawrid, al-Munjid, al-Muʿjam al-Wasīṭ, les
  dictionnaires spécialisés de l'Académie) : cygne `تِمٌّ`, renne `رَنَّةٌ`, violon `كَمَانٌ`, herse
  `مِمْشَطٌ`… Écris le plus courant. Un emprunt bien installé dans la presse arabe est accepté
  (`بِيَانُو`, `أُوبِرَا`, `سِيمْفُونِيَّةٌ`). N'écarte un sens que si tu ne connais **aucune** forme
  fiable ; dans ce cas, note-le dans ton compte rendu. Les lots précédents sont restés vers 60-75 % :
  vise vraiment 85 %.

## Un sens déjà porté par un mot arabe du site (lots 35 à 40)

Quand le mot arabe juste pour un sens candidat **existe déjà** dans `tous-les-mots.tsv` (ou un autre
`nouveaux/NN.txt`) mais avec d'autres sens français (« armistice » → `هُدْنَةٌ`, noté « trêve »), ne le
saute pas et n'écris pas de doublon : ajoute une ligne à `sens/NN.txt`,
`mot arabe écrit exactement comme dans le site | sens français à ajouter` (par exemple
`هُدْنَةٌ | armistice`). Le script de construction ajoute ce sens à la fiche existante. Seulement si le
mot porte vraiment ce sens en arabe littéraire ; pas pour un homographe d'une autre nature (le verbe
`حَسَبَ` « calculer » n'est pas la préposition `حَسَبَ` « selon » : écris alors une ligne normale et
ajoute `حَسَبَ | v` — l'arabe et le code de nature de ta ligne — à `homographes/NN.txt`, sinon le contrôle
la refuse comme doublon).
