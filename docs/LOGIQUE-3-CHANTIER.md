# Chantier LOGIQUE-3 : neuf logiques exhaustives, accessibles aux débutants, et la philosophie analytique

Demande du créateur (14 décembre, 17 h 19) :
- rendre **absolument exhaustives** neuf logiques : propositionnelle, prédicats, métathéorie, second ordre (avec
  le troisième ordre, l'ordre ω et la théorie des types), modale, épistémique, méréologie, vérifacteurs,
  argumentation ;
- rendre **chaque notion complexe compréhensible** par quelqu'un qui n'a jamais fait de logique ;
- créer un domaine **« Philosophie analytique »** exhaustif dans l'espace Philosophie.

Sources lues en entier, page par page, avant d'écrire. Rien de supprimé, sauf les erreurs (corrigées) et les
répétitions (réduites à un rappel suivi d'un renvoi).

## Les sources

- **70 PDF, environ 6 200 pages** : 61 fichiers du Drive retenus, 8 PDF joints, puis la version complète de
  « Tu ne peux pas démontrer que je ne suis pas Dieu », jointe en cours de route parce que le connecteur Drive
  s'arrêtait à la page 80. Registre, classes et raisons des exclusions : `docs/LOGIQUE-3-SOURCES.md`.
- **Hors périmètre** : les dossiers ISLAM, CROYANCE et Rédaction de Document du Drive (deux exceptions lues), et
  les cinq textes classiques de plus de 10 Mo du dossier Métaphysique (Kant, Descartes, Malebranche, Aristote).

## La méthode

1. **Lecture** : 63 lots de 20 à 250 pages, un lecteur par lot, toutes les pages lues (OCR ou image quand
   l'extraction était abîmée). Chaque élément est consigné avec son verdict (présent, partiel, absent, ailleurs),
   sa place sur le site et les erreurs du document. Fiches : `docs/logique-3-fiches/L-*.md` (logique) et `A-*.md`
   (philosophie analytique). Consignes : `CONSIGNES-LECTURE.md`.
2. **Matrice de couverture** (`docs/LOGIQUE-3-COUVERTURE.md`) : tous les manques des fiches, rangés par module,
   et les **planchers** de l'état de l'art (les notions qu'un cours complet doit contenir).
3. **Intégration** : 25 groupes de chapitres, un intégrateur par groupe (consignes : `CONSIGNES-INTEGRATION.md`).
   Chacun comble les manques qui visent ses chapitres et fait la passe « débutant ». Pour chaque notion difficile,
   le lecteur trouve dans l'ordre : l'intuition, un exemple courant, la définition avec la lecture à voix haute
   des symboles, un exemple pas à pas, un piège, l'usage et l'origine, un « À retenir », puis des exercices du
   niveau 1 au niveau 5. L'intégrateur réduit aussi les répétitions. Rapports : `INT-<groupe>.md`.
4. **Philosophie analytique** : 6 rédacteurs pour 12 chapitres (consignes : `CONSIGNES-ANALYTIQUE.md`, rapports
   `RED-W1` à `W6`), puis un balayage final en deux moitiés (`BAL-1`, `BAL-2`) : dernières fiches, renvois,
   doublons internes.
5. **Doublons entre modules** : 16 cas traités (`DOUBLONS.md`).
6. **Vérification avant chaque mise en ligne**, dans un arbre propre, par `outils3/verifier-commit.sh` :
   - test de contenu (tous les chapitres, toutes les clés recalculées) ;
   - couverture, symboles et test de chaque chapitre modifié ;
   - vérification de type du contenu.

   Ensuite viennent le commit, le push et le contrôle du déploiement Vercel.

## Les résultats

- **Lecture** : 57 fiches, environ 5 700 éléments contrôlés. Avant intégration, 3 563 étaient présents, 985
  ailleurs sur le site, 659 partiels et 477 absents.
- **Manques** relevés pour les neuf logiques : 555 lignes, plus les notions de plancher signalées. Toutes ont été
  reprises : ajoutées, déjà présentes (le lecteur s'était trompé), renvoyées, ou écartées avec leur raison. Le
  détail figure dans les rapports `INT-*`, et les comptes dans la matrice, section « État final ».
- **Planchers** après intégration : toutes les notions attendues sont présentes, dont le troisième ordre, l'ordre
  ω, la réduction de Hintikka, la loi V, Beth, Craig, Robinson, Ehrenfeucht-Fraïssé, le réalisme modal, la
  sémantique bidimensionnelle et le problème des multiples. Le théorème de Church est énoncé dans la métathéorie
  et développé dans les prédicats.
- **Site** :
  - de 302 à 315 chapitres : 12 chapitres d'analytique et « Du troisième ordre à l'ordre ω » ;
  - de 13 744 à 15 249 exercices ;
  - pour les logiques, de 3 094 à 3 193 notions et de 9 355 à 10 175 exercices.
  Tous les tests sont à zéro erreur.
- **Philosophie analytique** : 12 chapitres, 685 exercices, entre 47 et 66 par chapitre.
- **Erreurs anciennes du site corrigées** : une centaine de mentions dans les rapports, dont environ 70 erreurs de
  fond. Exemples :
  - S5 attribué à Gödel au lieu de Porte ;
  - la classe ∀∃∀ rend la satisfiabilité indécidable, pas la validité ;
  - les logiques connexives adoptent la thèse d'Aristote, elles ne la refusent pas ;
  - le mot inventé par Carnap est « babig » ;
  - la date de la naturalisation de Gödel ;
  - les prépositions grecques des lieux.
- **Écriture arabe** : aucun verset ni hadith n'est plus écrit deux fois en arabe dans l'espace Logique et
  Philosophie. Les termes de la munāẓara et les statuts modaux sont passés en translittération.
- **Une soixantaine de commits**, environ 30 300 lignes ajoutées dans `src/`.

## Décisions et limites

- **`npm ci` refusé** par le mode automatique : les tests passent par `npx tsx`, la vérification de type est
  limitée au contenu, et le déploiement Vercel sert de contrôle de construction. Tous les déploiements contrôlés
  ont réussi.
- **Recherches web** : le quota partagé s'est parfois épuisé et les résultats ne donnaient souvent que des titres.
  Les faits non recoupés sont formulés avec prudence et listés dans les rapports.
- **Hors périmètre, consigné sans être traité** :
  - 142 lignes de fiches qui visent d'autres logiques ou d'autres domaines de philosophie (esprit, morale,
    sciences, langage). Exemple : les arguments de la théorie de l'identité chez Cozic ;
  - les termes en écriture arabe du manṭiq et de plusieurs domaines de philosophie, qui ne sont pas des versets ;
  - une trentaine de versets cités à la fois dans l'espace Philosophie et dans le corpus coranique du module
    d'arabe.
- **À vérifier** : l'attribution du *Sirāj al-mīzān* à Rāmbūrī (paradoxes/commentaires.ts), et la source du
  « tas de grains » de Wittgenstein.

## Journal

- **17 h 19** : demande du créateur.
- **17 h 30** : 70 sources recensées et extraites, et inventaire du site. Squelette de « Philosophie analytique »
  en ligne, dans la nouvelle famille « Les courants et les méthodes ».
- **17 h 36** : le créateur demande un récap toutes les 20 minutes.
- **17 h 59** : premier état de la matrice et des planchers, et consignes d'intégration.
- **18 h 00** : intégrateurs du second ordre, de la méréologie, de l'épistémique et de la modale lancés, ainsi que
  les 6 rédacteurs d'analytique.
- **18 h 13** : le créateur accepte que les deux lectures bloquées par le mode automatique soient relancées.
- **18 h 17** : il joint le PDF complet de « Tu ne peux pas démontrer… ».
- **18 h 25** : premier groupe en ligne (modale, modalités, histoire et Kripke).
- **18 h 30** : toutes les sources de logique sont lues.
- **18 h 40** : second ordre en ligne, avec le chapitre « Du troisième ordre à l'ordre ω ».
- **18 h 55** : les 12 chapitres d'analytique sont en ligne.
- **19 h 00** : toutes les sources sont lues.
- **19 h 30** : les 25 groupes d'intégration sont en ligne, et les doublons entre modules sont traités.
- **19 h 36** : mise en ligne de tout ce qui est fini ; le balayage des chapitres 7 à 12 d'analytique se termine.
- **19 h 45** : balayage d'analytique fini et en ligne ; matrice finale et bilan. Chantier terminé.
