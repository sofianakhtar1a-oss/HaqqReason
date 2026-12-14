# INT-A3 : rapport d'intégration, module `argumentation`

Fichiers modifiés (et eux seuls) : `src/lib/logique-formelle/contenu/argumentation/` `debattre.ts`, `rhetorique.ts`,
`dialogue.ts`, `dung.ts`, `extensions.ts`. Ni `index.ts` ni `carte.ts` n'ont été touchés.

## Correction obligatoire : l'écriture arabe dans `debattre.ts`

- Sept termes en écriture arabe remplacés par leur seule translittération savante : munāẓara (titre de la définition),
  taḥrīr maḥall al-nizāʿ (titre de la définition), manʿ, naqḍ, muʿāraḍa (cartes des coups), mukābara, ghaṣb (cartes
  des fautes). Le sens est conservé : chaque carte garde sa glose française ; j'ai ajouté le sens littéral là où le
  titre n'en avait pas (naqḍ, « démolition » ; muʿāraḍa, « opposition » ; manʿ, « refus »).
- Il ne reste en écriture arabe, dans mes cinq fichiers, que les quatre versets de `debattre.ts` (section « L'éthique du
  débat et les indications du Coran », lignes 691, 700, 709 et 718 après mes ajouts).
- Chaque verset est suivi **aussitôt** de sa traduction et de sa référence : l'élément suivant du bloc commence par
  « Traduction : « … » » et finit par (16:125), (29:46), (2:111), (2:258). Le titre de chaque bloc porte aussi la
  référence.
- Recherche dans tout `src/`, sur le squelette consonantique (voyelles, signes coraniques, alifs et hamzas retirés,
  donc insensible aux variantes de graphie) :
  - 16:125, 29:46 et 2:111 : **nulle part ailleurs** en arabe. `rhetorique.ts` cite 16:125 en translittération et en
    français seulement, et renvoie à `debattre.ts` pour le texte arabe.
  - **2:258 : présent aussi en arabe** dans `src/lib/langues/arabe/coran/pont.json`, l'entrée `"s":2,"v":258` d'un
    exercice de lecture du module d'arabe (l'alif de pause de أَنَا۠). Ce fichier n'est pas à moi : je n'y ai pas
    touché, et j'ai laissé le verset dans `debattre.ts`, comme demandé. **À trancher par toi** : soit on tient
    `pont.json` pour un corpus de lecture hors du champ de la règle, soit on retire l'arabe de 2:258 dans `debattre.ts`
    (en gardant la traduction et la référence).

## Manques

### Matrice (section « ### argumentation ») : lignes qui visent mes fichiers

- [L-argu-1 p. 9] Définition d'Aristote, *Rhét.* I, 2, 1355b : déjà présent (`rhetorique.ts`, histoire « d'un art
  décrié à une discipline ») ; j'ai ajouté la référence Bekker 1355b. A1 l'a aussi posée dans `structure.ts`, avec
  renvoi vers moi.
- [L-dialectique-aristotenicienne-1 p. 29-30] Principe de traduction « organique » : écarté. C'est la règle de
  traduction propre au livre de Pelletier, sans usage pour le lecteur du site ; le vocabulaire grec est traité dans la
  Syllogistique.
- [L-dialectique-aristotenicienne-1 p. 31] La dialectique, activité naturelle comme la marche, non jeu artificiel comme
  les échecs (contre Brunschwig) : ajouté (`dialogue.ts`, section « Pourquoi la dialectique ? », rem « une activité
  naturelle, comme la marche (Pelletier) »). Exercice `w17`.
- [L-dialectique-aristotenicienne-1 p. 38-39] La marche devenue art (acteur, mannequin, alpiniste) ; les règles de
  l'Organon aident la raison sans l'inventer : ajouté (même remarque).
- [L-dialectique-aristotenicienne-1 p. 40-41] Désir de savoir ; Descartes (*Règles* II) contre le réalisme d'Aristote
  (*Parties des animaux* I, 5 ; *Éth. Nic.* I, 1094b) : ajouté (`dialogue.ts`, même section, rem « se contenter du
  probable ? »). Écarté : le « vœu de pauvreté » attribué à Husserl, attribution que je n'ai pas pu vérifier.
- [L-dialectique-aristotenicienne-1 p. 44, n. 105] Sympathie non consciente, évidence invoquée à tort, dogmatisme puis
  scepticisme désabusé : ajouté (`dialogue.ts`, piège « l'illusion d'évidence », avec renvoi à la rem « le signe et la
  chose signifiée » de `syllogistique/dialectique.ts`). Exercice `g39`.
- [L-dialectique-aristotenicienne-1 p. 62-63] Illusion de savoir de science ; *République* VI, 506c (opinions sans
  science, aveugles) : ajouté (même piège).
- [L-dialectique-aristotenicienne-1 p. 63-64] Socrate et les définitions universelles (*Mét.* M, 4, 1078b17-30) :
  ajouté (`dialogue.ts`, carte « Socrate et la définition » dans « Quelques autres repères »). Écarté : l'étonnement
  d'Aubenque, détail de commentaire.
- [L-dialectique-aristotenicienne-2 p. 124] Les sept « dehors apparents » d'une recherche dialectique et la thèse du
  « fouillis » : ajouté (`dialogue.ts`, intertitre « Pourquoi un dialogue, et pourquoi une dispute ? La lecture de
  Pelletier », paragraphe d'ouverture), avec renvoi au cœur de la thèse dans `syllogistique/jeu-dialectique.ts`
  (section « Un jeu à deux rôles »), sans la répéter.
- [L-dialectique-aristotenicienne-2 p. 135-136] Viano renverse l'ordre des causes (le désir de dialoguer donnerait la
  forme interrogative) ; Ong (la conversation, non la contradiction sèche) : ajouté (`dialogue.ts`, rem « qui
  commande : le dialogue ou la demande ? »). Exercice `g40`.
- [L-dialectique-aristotenicienne-2 p. 137, n. 347] Schaerer (artifice chez Pascal et Hume, élément premier chez
  Platon) : ajouté (`dialogue.ts`, rem « le dialogue, artifice ou élément premier ? »). Exercice `g43`.
- [L-dialectique-aristotenicienne-2 p. 143-144] Épisode de Calliclès (*Gorgias* 505d-506a), danger des longs
  discours, *Protagoras* 334c-338e : ajouté (`dialogue.ts`, histoire « Calliclès, ou le danger du long discours », à
  la suite de « deux sortes de contradiction (*Sophiste*, 268b) »). La lecture du répondeur gardien reste dans
  `syllogistique/jeu-dialectique.ts` (renvoi). Exercice `g41`.
- [L-dialectique-aristotenicienne-2 p. 146-148] Les deux niveaux de demande (*Topiques* I, 11 et VIII, 4 ; questions
  premières et secondaires chez Robinson) : ajouté (`dialogue.ts`, section « La dialectique ancienne, médiévale et
  arabe », rem « deux niveaux de demande ») ; rappel d'une ligne dans `debattre.ts` (ex « une marche d'escalier »).
  La coquille de la source (149a22 pour 159a22) n'est pas reprise : la remarque renvoie à celle de la Syllogistique.
  Exercices `g35`, `g36`.
- [L-dialectique-aristotenicienne-2 p. 149] La dialectique, investigation permanente (*skepsis*, la crainte de l'autre
  branche selon Thomas d'Aquin, Sainte-Beuve) : ajouté (`dialogue.ts`, déf. « investigation permanente », avec un
  exemple courant, le médecin et son diagnostic). Exercices `g37`, `g38`.
- [L-dialectique-aristotenicienne-2 p. 150] Brunschwig (le dialogue comme frein, « que t'en semble ? » au lieu de
  « qu'en est-il ? ») et la réponse de Pelletier : ajouté (`dialogue.ts`, rem « un regard désenchanté, et la
  réponse »). La ligne visait la Syllogistique ; je l'ai placée ici parce qu'elle est l'objection directe à
  l'investigation permanente, sur la même page.
- [L-dialectique-aristotenicienne-2 p. 151-152] Caractère *skeptikē*, flair, Sainte-Beuve : ajouté pour *skepsis* et
  Sainte-Beuve (même définition) ; le flair : renvoi (rem « euphuia : le flair de l'esprit » de
  `syllogistique/jeu-dialectique.ts`) ; Claude Bernard et Meyer écartés (citations de détail).
- [L-dialectique-aristotenicienne-2 p. 153-155] Lecture irénique de Viano (structures constantes, lieux du genre et de
  l'espèce, discussion rendue inutile) et réponse de Pelletier : ajouté (`dialogue.ts`, rem « une lecture irénique, et
  la réponse de Pelletier »). Exercice `g42`.
- [L-dialectique-aristotenicienne-2 p. 155-156] Incohérence naturelle de la matière endoxale (*Rhét.* II, 25,
  1402a33-34), « du faux tout s'ensuit », on argumente mal contre soi (l'« aiguillon » d'Aubenque) : ajouté (même
  remarque). Le motif psychologique déjà donné avec Valéry dans `syllogistique/jeu-dialectique.ts` n'est pas redit
  (renvoi).
- [L-dialectique-aristotenicienne-2 p. 157-158] Asymétrie détruire / établir : adage (*bonum ex integra causa, malum
  ex quocumque defectu* ; *bonum ex omnibus, malum ex uno* chez Pelletier) et analogies (prototype, assiette, ami
  éprouvé) : ajouté (`debattre.ts`, section munāẓara, rem « pourquoi éprouver est plus facile que bâtir »), avec renvoi
  au théorème « asymétrie de la preuve » de `syllogistique/dialectique.ts` ; rappel d'une ligne dans `dialogue.ts`.
  Exercice `d62`.
- [L-dialectique-aristotenicienne-3 p. 259, n. 672] Perelman, dialogue critique et dialogue dialectique, et la critique
  de Pelletier : déjà présent (`rhetorique.ts`, rem « le dialogue critique et le dialogue dialectique selon
  Perelman »).
- [L-dialectique-aristotenicienne-3 p. 293-294] *Rhét.* III, 1 et les cinq parties latines : ajouté pour mes fichiers
  (`rhetorique.ts` : III, 1, 1403b dans la rem « ce qu'Aristote traite, et ce qu'il laisse » ; *Rhét. à Hérennius* I,
  2, 3 ; *De l'invention* I, 7, 9 ; Quintilien III, 3). Boèce écarté (simple relais de transmission). « Les trois
  tâches du demandeur » : déjà dans `syllogistique/jeu-dialectique.ts`.
- [L-dialectique-aristotenicienne-4 p. 362-363] L'espèce appliquée à « il est bon de pardonner » (usage destructif),
  définition du bien (I, 6), sacrifice pour l'enfant : ajouté (`rhetorique.ts`, ex « détruire avec la même espèce :
  faut-il toujours pardonner ? », avec la définition du bien) ; le sacrifice pour l'enfant est déjà transposé (ex « le
  beau par le honteux », le blessé secouru). Exercice `r69`.
- [L-dialectique-aristotenicienne-4 p. 402-404] Critique de Tricot et de De Pater, demandeur qui joue le répondeur
  (*ultra vires*), Maurus : déjà présent pour l'idée utile (`debattre.ts`, « Cacher ce qu'on préfère » ;
  `syllogistique/jeu-dialectique.ts`, déf. « demande et réponse ») ; la critique des traducteurs et Maurus sont
  laissées à la Syllogistique (commentaire de traduction). En contre-interrogatoire, les questions orientées restent
  admises : je n'ai pas ajouté de mise en garde qui brouillerait ce conseil.
- [L-dialectique-aristotenicienne-5 p. 460-463] Bibliographie : ajouté pour `rhetorique.ts` *Le Champ de
  l'argumentation* (Perelman, 1970) ; les autres titres (Braun, Baird, Bouchard, Barnes, De Gandt, Gonseth, Nussbaum,
  Owen, Sichirollo, Stocks) relèvent des « Pour aller plus loin » de la Syllogistique : écartés de mes fichiers.
- [L-dialectique-hall-open-scienc-2 p. 75] « Le Président est malade » : déjà présent (`construire.ts` d'A1, ex
  « repérer une prétention : de combien de façons peut-on dire non ? », exemple transposé ;
  `philosophie/langage/actes-implicature.ts`). Ajouté dans `debattre.ts` le seul usage propre au débat (section
  « Fixer le point de désaccord », rem « sur quoi porte le « non » ? » : chaque contestation appelle une autre
  réponse), avec renvois. Notion `contester`, exercices `d63`, `d64`.
- [L-dialectique-hall-open-scienc-2 p. 117-118] (fiche, PARTIEL) Vygotski et le socio-constructivisme (Gilly) : ajouté
  (`debattre.ts`, section « La discussion rationnelle », rem « un appui en psychologie : on apprend en confrontant » :
  Vygotski, zone proximale de développement, conflit socio-cognitif de Doise, Mugny et Perret-Clermont, synthèse de
  Gilly). Notion `socio`, exercices `d65`, `d66`.
- [L-dialectique-hall-open-scienc-2 p. 81-82] Les quatre différences identité / non-contradiction (« justifier ou
  debattre ») : laissé à A2 (`justifier.ts`, autocontradiction) ; pas de place naturelle dans `debattre.ts`.
- [L-dialectique-hall-open-scienc-7 p. 483] *Subtilitas applicandi* (Rambach, Gadamer) : déjà présent (`debattre.ts`,
  carte « Les remèdes à la faillibilité »).
- [L-theorie-de-l-argumentation-l-1 p. 57-58] Exemple 8 de Raddaoui : ajouté (`dung.ts`, section « Lire un graphe
  d'attaques » : bloc dessiné et rem « ce que la relation d'attaque n'est pas obligée d'être »). La source dit que la
  relation n'est « en général » ni irréflexive, ni symétrique, ni antisymétrique ; le site précise que celle de
  l'exemple est antisymétrique (aucune attaque mutuelle), pour éviter le contresens. Repris dans `extensions.ts` pour
  CF2. Exercices `d44`, `d45`, `d46`, `e71`, `e72`.
- [L-theorie-de-l-argumentation-l-1 p. 58] Sémantiques naïve et CF2 : ajouté (`extensions.ts`, section « Existence et
  unicité » : déf. « extension naïve », ex « pourquoi « naïve » ? », déf. « sémantique CF2 », ex « CF2 pas à pas »,
  rem « ce que CF2 change, et ce qu'elle coûte »). Notion `naive-cf2`, exercices `e67` à `e71`. Toutes les extensions
  citées ont été recalculées par programme (naïves et CF2 avec mon script, les autres avec le moteur du site).
- [L-theorie-de-l-argumentation-l-1 p. 58] Argumentation hiérarchique de Modgil (2006) : déjà présent (`dung.ts`, rem
  « d'autres prolongements, à connaître de nom »).

### Lignes de Pelletier qui visent la Syllogistique

Les autres lignes de Pelletier (L-dialectique-aristotenicienne-1 à -5) visent `syllogistique/dialectique.ts`, `lieux.ts`
ou `jeu-dialectique.ts`, ou `construire.ts` d'A1 (instruments, homonymie de l'amour, ordre des instruments). Je n'y ai
pas touché. Renvois utiles posés depuis mes fichiers : théorème « asymétrie de la preuve » et rem « le signe et la
chose signifiée » (`syllogistique/dialectique.ts`) ; section « Un jeu à deux rôles », rem « les deux fautes du répondeur
au départ » et rem « euphuia : le flair de l'esprit » (`syllogistique/jeu-dialectique.ts`).

### Plancher : argumentation

Toutes les notions y sont marquées « présent ». Contrôlé pour mes chapitres : Dung, fondée, préférée, stable,
semi-stable, idéale, étiquetages et Caminada (`dung.ts`, `extensions.ts`) ; jeux de dialogue, Hamblin, Lorenzen,
obligationes (`dialogue.ts`) ; Perelman (`rhetorique.ts`, avec renvoi à `schemas.ts`) ; jadal et munāẓara
(`debattre.ts`, `dialogue.ts`). Rien à ajouter.

## Débutants

**`debattre.ts`** (munāẓara et charge de la preuve) :

- intuition en une phrase (« celui qui affirme doit prouver ; celui qui doute peut se contenter de demander ») ;
- exemple de la vie courante, « la charge de la preuve à la maison » (le chocolat), qui montre la demande de preuve, le
  manʿ avec sanad et la muʿāraḍa, et la règle « la charge de la preuve suit le rôle » ;
- l'exemple travaillé existant (« une munāẓara en miniature ») suit ;
- remarque sur l'asymétrie, avec trois images courantes ;
- renvoi à « Réfuter et répondre aux objections » pour la charge de la preuve en général, sans la redire ;
- exercices `d60` (niveau 1), `d61` (2), `d62` (3).

**`rhetorique.ts`** (ethos, pathos, logos) :

- intuition et exemple courant (l'ami qui veut t'emmener au cinéma) ;
- exemple travaillé « analyser une publicité, pas à pas » (le dentifrice : ethos emprunté, pathos hors sujet, logos
  invérifiable) ;
- piège « trois preuves, trois contrefaçons » (une preuve n'est pas fautive parce qu'elle est un ethos ou un pathos) ;
- « À retenir » propre aux trois preuves ;
- exercices `r65` (1), `r66` (2, plusieurs réponses : l'enfant qui veut un chien), `r67` (3), `r68` (4).

**`dung.ts`** (cadres de Dung par un dessin et une histoire) :

- intuition (des points et des flèches) ;
- histoire du « pique-nique du dimanche » et son graphe dessiné, fil rouge des deux chapitres ;
- lecture à voix haute de (A, R), R ⊆ A × A, (a, b) ∈ R, S⁺, S ∩ S⁺ = ∅, F(S) = { a | S défend a }, S ⊆ F(S) ;
- exemple travaillé « le pique-nique, pas à pas » ({a, c, e} admissible, {a, c} non, {b, e} oui, les sept
  admissibles) ;
- exercices `d40` (1), `d41`, `d42` (2, clés calculées), `d43` (3).

**`extensions.ts`** (les extensions pas à pas sur un même graphe) :

- nouvelle section « Toutes les sémantiques sur un même graphe : le pique-nique » : graphe interactif, puis
  complètes, fondée (itération de F), préférées, stables, semi-stables et acceptation, étape par étape ;
- remarque « pourquoi préférées et stables coïncident ici » ;
- « À retenir » qui donne la méthode de calcul à la main ;
- lecture à voix haute de S = F(S) (point fixe) et de S ∪ S⁺ ;
- exercices `e60` à `e66` (niveaux 2 et 3, presque tous à clé calculée : fondée, stables, ensemble, acceptation
  crédule et sceptique, étiquetage).

**`dialogue.ts`** : les ajouts de Pelletier portent chacun une intuition ou un exemple (la marche, le médecin et son
diagnostic, l'étudiant qui confond aise et évidence), un piège (« l'illusion d'évidence ») et une ligne au « À retenir »
final.

## Répétitions

Réduites (rappel et renvoi) :

- `rhetorique.ts`, **les trois familles d'arguments de Perelman** (demande du coordinateur) : la bonne place est
  `schemas.ts` d'A1, qui développe chaque argument avec ses questions critiques, l'analogie (thème et phore) et
  l'exemple, l'illustration et le modèle. Les cartes, l'exemple « règle de justice et analogie » et le piège « les
  « quasi logiques » ne sont pas des preuves » sont remplacés par un paragraphe de rappel qui renvoie à `schemas.ts`
  (sections « Les arguments quasi logiques de Perelman » et « Ressemblance, cas et étiquettes »). La **dissociation**
  reste dans `rhetorique.ts`, seul endroit où elle est développée. Les notions `quasi`, `reel` et `fondant` gardent
  leurs exercices, que le rappel suffit à résoudre.
- `debattre.ts`, Mill (*De la liberté*) : raconté deux fois dans le chapitre ; le premier passage devient un rappel
  avec renvoi à la section « La discussion rationnelle », où la formule « qui ne connaît que son côté de la question
  n'en connaît guère » est maintenant rangée.
- `debattre.ts`, le dilemme : ses conditions recoupaient « Le dilemme et ses parades » de `refuter.ts` ; la
  définition devient un rappel avec renvoi. Je garde le lien avec le sabr wa taqsīm.
- `debattre.ts`, la question complexe : l'explication renvoie à « Question piège » de `sophismes.ts` ; je garde la
  parade en contre-interrogatoire et le manʿ porté sur la question.
- `dialogue.ts`, rem « la controverse dans la tradition arabe » : rappel avec gloses d'un mot, et renvoi (qui
  manquait) au détail de `debattre.ts`.

Doublons repérés hors de mes fichiers :

- `justifier.ts` (A2, vers la l. 1176) cite aussi la formule de Mill sur « son côté de la question » : la place
  naturelle est `debattre.ts`, section « La discussion rationnelle ».
- `construire.ts` (A1, histoire « les états de cause » et cartes des types de question) recoupe en partie les états de
  cause de `debattre.ts`. A1 renvoie déjà vers moi : acceptable comme rappel.
- `structure.ts` (A1, piège « persuader, convaincre, démontrer ») redit en une phrase le critère de Perelman, développé
  dans `rhetorique.ts` (déf. « auditoire ») : acceptable comme rappel.
- Entre modules : le parallèle munāẓara / pragmatique formelle de `philosophie/langage/actes-implicature.ts` (manʿ,
  naqḍ, muʿāraḍa, al-Ījī) est bref et pointe vers une comparaison, pas une redite. Le verset 2:258 en arabe est
  traité plus haut.

## Erreurs du site corrigées

- Écriture arabe hors verset dans `debattre.ts` (sept termes) : corrigée (voir la première section).
- Attribution de CF2 : le site disait « (Baroni, Giacomin) ». C'est maintenant Baroni, Giacomin et Guida (2005),
  réétudiée par Gaggl et Woltran (« cf2 Semantics Revisited », 2010). La thèse de Raddaoui la cite sous le nom de ces
  derniers : l'erreur n'est pas reprise. Vérifié par recherche web.
- Sémantique naïve : la thèse la range parmi les sémantiques « de Dung ». Le site précise qu'elle n'est pas dans
  l'article de 1995.
- Exemple de ma propre première rédaction, corrigé avant la fin : « qu'est-ce qui te le fait dire ? » réclame la
  preuve ; ce n'est pas un istifsār, qui demande une précision de sens.

## Chiffres

- Sections ajoutées : 1 (`extensions.ts`, « Toutes les sémantiques sur un même graphe : le pique-nique »).
- Notions ajoutées : 7 (`debattre.ts` : `contester`, `socio` ; `dialogue.ts` : `niveaux-demande`, `investigation`,
  `dispute` ; `extensions.ts` : `pas-a-pas`, `naive-cf2`). Chacune a au moins deux exercices.
- Exercices ajoutés : 42 :
  - `debattre.ts` : 59 → 66 (`d60` à `d66`) ;
  - `rhetorique.ts` : 62 → 67 (`r65` à `r69`) ;
  - `dialogue.ts` : 50 → 60 (`g35` à `g43`, `w17`) ;
  - `dung.ts` : 39 → 46 (`d40` à `d46`) ;
  - `extensions.ts` : 52 → 65 (`e60` à `e72`).

- Tests :
  - `test-logique-chapitre.mts` : 0 erreur, 0 avertissement pour chacun des cinq chapitres ;
  - `test-logique-contenu.mts` : 315 chapitres, 15 202 exercices, 0 erreur, 0 avertissement ;
  - `test-logique-symboles.mts` : 237 symboles, 0 erreur.
- Faits vérifiés par recherche web :
  - CF2 (Baroni, Giacomin et Guida 2005 ; Gaggl et Woltran 2010) ;
  - l'adage *bonum ex integra causa* ;
  - le conflit socio-cognitif (Doise, Mugny, Perret-Clermont) ;
  - Schaerer, *La Question platonicienne* ;
  - l'article de Viano, vérifié dans la bibliographie de Pelletier.

## Reste à faire

- Trancher le doublon du verset 2:258 en arabe (`debattre.ts` et `langues/arabe/coran/pont.json`).
- A2 : vérifier que les quatre différences identité / non-contradiction ([L-dialectique-hall-open-scienc-2 p. 81-82])
  ont bien trouvé place dans `justifier.ts`.
