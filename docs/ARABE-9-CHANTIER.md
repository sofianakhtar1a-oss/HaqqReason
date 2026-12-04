# Chantier : plus aucune faute de prononciation (4 déc.)

Demande (18 h 52) : appliquer la mission « une prononciation arabe sans aucune faute » : remplacer la
voix du téléphone par des sons dont la justesse est prouvée, pour l'alphabet, les mots et les phrases.
Règle d'or : un son n'est juste que s'il vient d'une source d'autorité qui dit exactement le texte
affiché, ou si une oreille qualifiée (le créateur) l'a validé. Tout le reste est « à valider ».

## Ce qui existe et sert de fondation

- ARABE-8 : la voix du téléphone reçoit un texte entièrement vocalisé (91 467 textes testés).
- Les récitations d'EveryAyah (al-Ḥuṣarī muʿallim par défaut), déjà écoutées dans le navigateur.
- Le moteur du tajwīd : prononcer(v, de, a, "arret" | "suite" | "coupe") dit comment un passage se lit.
- L'espace de stockage Supabase du site, et le mode créateur (session vérifiée côté serveur).

## Tâches (poids sur 100)

- [x] Les sources : rapport (licences, récitateurs, moteurs de voix et leurs prix), docs/ARABE-9-SOURCES.md — 10
- [x] Le socle : empreinte du texte dit, registre public en 16 tranches chargées d'avance, lecteur
  (passage au centième, repli sur la voix du téléphone si le fichier ne se lit pas), parler() joue
  d'abord le son vérifié, une suite de syllabes se dit syllabe par syllabe, bouton pointillé quand
  la voix de secours a parlé — 20
- [x] Le studio (mode créateur) : les 411 sons de l'alphabet, micro, silences coupés, volume à niveau,
  WAV mono 24 kHz, réécoute, garder ou jeter, raccourcis clavier ; l'espace public des sons se crée
  seul — 15
- [x] La file de validation : ✓ / ✗ avec commentaire, séries de 50, compteurs ; « tous les sons » — 10
- [x] Le Coran : minutage quran-align (CC BY 4.0) ; 757 mots et passages du pont sur 986 dits par
  al-Ḥuṣarī, chacun là où il se dit sans liaison avec ses voisins, avec la lecture qu'on y entend — 15
- [x] « Les vrais sons » : ce qui parle, d'où ça vient, licences et liens — 5
- [~] La voix générée pour le vocabulaire et les phrases : la liste est prête (65 454 textes dits,
  1 847 572 caractères, rangés par priorité, scripts/langues/arabe/sons/inventaire.mts), les moteurs et
  leurs prix comparés ; la génération elle-même attend une décision (voir plus bas) — 10 (5 faits)
- [x] Tests : test-sons (empreintes, registre, studio complet, Coran, liste à générer, sources) — 10
- [x] Vérifications : typage, lint, construction, captures (studio, « Les vrais sons », pont), mise en
  ligne — 5

Avancement : 95 %.

## En attente d'une décision

La voix générée passe par un moteur payant (au caractère). Pour la brancher, il fallait ajouter le SDK
de Vercel (paquet « ai ») et faire générer les sons par le serveur : l'installation du paquet a été
bloquée par un contrôle de sécurité de l'environnement de travail. Rien n'a été dépensé. Il faut l'accord
explicite de l'utilisateur sur le moteur et le montant (rangs 1 à 3 : environ 1 à 7 $ selon le moteur ;
tout : 28 à 148 $), après quoi le branchement prend une heure : bouton « Générer » dans le studio, sons
rangés « à valider », jamais joués avant un ✓.

## Journal

- 18 h 54 : agent de recherche lancé (sources, licences, moteurs de voix).
- 19 h 00 : minutage quran-align bloqué par le réseau de l'espace de travail : demandé à l'utilisateur.
- 19 h 08 : fichier reçu ; empreintes SHA-1 identiques à celles du README de l'auteur.
- 19 h 15 : 6 228 versets sur 6 236 découpés exactement comme notre texte (les 8 autres sont écartés).
- 19 h 25 : tests (arabe, tajwīd, coran, règles, langues, histoires, sons), typage, lint, construction bons.
- 19 h 18 : commit a1c8eed en ligne (socle, studio, file, Coran, « Les vrais sons »).
- 19 h 22 : captures : un passage du pont joue « waqur rabbi » par al-Ḥuṣarī ; on ne coupe plus avant un
  alif de liaison (la consonne suivante s'accrochait) : 757 / 986. Commit 10024a6.
- 19 h 25 : l'utilisateur ne veut plus de fenêtres de permission : agent de recherche arrêté, plus de
  pages web ouvertes ; rapport des sources écrit à partir de ce qui avait été vérifié.
- 19 h 30 : liste de ce qui reste à générer (65 454 textes) ; installation du paquet « ai » bloquée par
  un contrôle de sécurité : la génération attend une décision.
