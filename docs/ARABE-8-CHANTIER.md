# Chantier : la voix prononce juste les lettres et les mots (4 déc.)

Demande (12 h 37) : « Il y a pas mal d'erreurs de prononciation de lettres et de mots. Il faut que tu les
corriges. » Avec des conseils collés : vocaliser intégralement (tashkīl) tout texte avant la synthèse
vocale ; écrire une lettre isolée avec sa voyelle (بَ et non ب), sinon la voix dit le nom de la lettre ;
des moteurs de voix meilleurs existent (ElevenLabs, Narakeet, Cartesia…).

## Ce qui existe et sert de fondation

- La voix est celle du téléphone (speechSynthesis) : parler() → texteArabeDit() → versLaVoix().
- ARABE-6 : la voix suit la translittération montrée (selonTranslit), l'alif de liaison, la chadda
  avant la voyelle, le petit alif, le nom d'Allah, les signes du muṣḥaf ramenés à ce qui se prononce.

## Le diagnostic

Un audit a fait passer par le chemin de parler() tout ce que l'application peut envoyer à la voix
arabe (vocabulaire et exemples, noms et sons des lettres, signes, paires, syllabes, « Prononcer juste »,
étapes de lecture, « Lis tout seul », jeux de lettres, symboles, conjugueur, cours de grammaire,
textes à comprendre, familles de mots, dictées, histoires, mots et passages du Coran) :

- 325 consonnes nues : le nūn et le mīm du muṣḥaf avant une lettre qui les absorbe (عِندَ، أَنتَ، لَكُم),
  la dernière lettre des mots empruntés (بُولِينْغ), le signe « لا » ;
- 86 ى qui se lisent « ī » (فِى، ٱلَّذِى، رَبِّى) : la voix y entendait un « ā » ;
- 5 lettres seules sans voyelle (آ، ة، ى) : la voix en disait le nom ;
- 1 translittération entre parenthèses (الشَّمْسُ (ash-shams)) que la voix arabe épelait.

## Tâches (poids sur 100)

- [x] L'audit de tout ce que reçoit la voix, rangé par sorte de faute — 15
- [x] La vocalisation complète avant la voix : un soukoun sur chaque consonne nue, une fatha devant
  l'alif qui allonge, ى lu « ī » après une kasra (écrit ي) ou « ā » après une fatha, le lām solaire
  laissé muet ; la chadda reste avant la voyelle — 30
- [x] Les signes qui ne se disent pas seuls passent par un mot (آ → آمَنَ, ٱ → بِسْمِ اللَّهِ, ة → مَدْرَسَة,
  ى → عَلَى, لا → لَا) ; une lettre seule garde toujours sa voyelle (بْ se dit أَبْ) — 10
- [x] Le mot de l'accueil suit sa translittération ; une translittération en lettres latines entre
  parenthèses reste à l'écran et n'est plus lue par la voix arabe — 10
- [x] Un test : les 91 467 textes que la voix peut recevoir lui arrivent entièrement vocalisés, sans
  écriture du muṣḥaf ni lettre latine (sans la correction, il trouve 421 fautes) — 20
- [x] Vérifications : tests (arabe, tajwīd, coran, règles, langues, histoires), typage, lint,
  construction ; commit et mise en ligne — 15

Avancement : 100 %.

## Hors du chantier, en attente d'une décision

Le timbre de la voix du téléphone (le r roulé, les emphatiques, le ʿayn) ne se corrige pas par le
texte. Des sons enregistrés par un moteur meilleur (ElevenLabs, Narakeet) pour les 570 sons de
l'alphabet, puis peut-être les mots, demanderaient une clé et des crédits : rien n'est fait sans accord.

## Journal

- 12 h 37 : demande reçue ; audit (40 616 textes au premier passage) : 416 fautes.
- 12 h 44 : vocalisationComplete branchée dans versLaVoix ; la normalisation NFC remettait la kasra
  avant la chadda : chaddaDabord passe en dernier. Tous les tests passent.
- 12 h 50 : test exhaustif (91 467 textes : s'y ajoutent conjugueur, cours, « Lis tout seul », jeux de
  lettres, familles de mots, lignes de syllabes) ; sansLatin pour la translittération entre parenthèses.
- 12 h 55 : typage, lint et construction bons.
- 12 h 55 : commit 1273766 en ligne (déploiement réussi).
