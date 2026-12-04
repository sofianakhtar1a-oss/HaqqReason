# Les sources des vrais sons de l'arabe (rapport, 4 déc.)

Règle d'or du chantier : un son n'est juste que s'il vient d'une source d'autorité qui dit exactement le
texte affiché, ou si une oreille qualifiée l'a validé. Ce rapport classe ce qui a été vérifié, et ce qui
en a été fait.

## Retenu et en service

### EveryAyah : les versets récités
- Qui parle : Shaykh Maḥmūd Khalīl al-Ḥuṣarī, récitation d'enseignement (al-muṣḥaf al-muʿallim),
  dossier `Husary_Muallim_128kbps` ; aussi al-Ḥuṣarī murattal, al-Minshāwī, al-ʿAfāsī.
- Couverture : les 6 236 versets, un fichier par verset (`SSSAAA.mp3`).
- Usage : écoutés directement depuis everyayah.com par le navigateur, rien n'est copié (comme depuis
  ARABE-7). Aucune licence de réutilisation n'a été trouvée : c'est pourquoi aucun fichier n'est recopié.
- Lien : https://everyayah.com

### quran-align : le minutage mot à mot
- Auteur : Collin Fair. Données : Creative Commons Attribution 4.0 (README et LICENSE du paquet de
  données du 24 novembre 2016) ; code : MIT. https://github.com/cpfair/quran-align
- Ce que c'est : pour chaque verset de 12 récitations d'EveryAyah (dont `Husary_Muallim_128kbps`), le
  début et la fin de chaque mot, en millisecondes. Un « mot » est un mot du texte ʿuthmānī de Tanzil
  séparé par des espaces : le même découpage que le nôtre.
- Précision annoncée par l'auteur : écart moyen de moins de 73 ms avec une méthode indépendante,
  98,5 à 99,9 % des mots découpés seuls.
- Vérifié ici : empreintes SHA-1 identiques à celles du README ; 6 228 versets sur 6 236 se découpent
  exactement comme notre texte (les 8 autres sont écartés).
- Usage : réduit aux seuls segments (scripts/langues/arabe/coran/donnees/), attribution dans le fichier,
  dans le code et sur la page « Les vrais sons ». 757 mots et passages du pont sur 986 sont dits par
  al-Ḥuṣarī, seulement là où le mot se dit sans liaison avec ses voisins (pas d'alif de liaison avalé au
  début ni juste après, pas d'assimilation) ; la lecture affichée sur le bouton est celle qu'on entend.

### Le studio de HaqqReason : l'alphabet
- Aucune source libre ne couvre les 411 sons de l'alphabet (lettres et voyelles, noms, signes,
  syllabes, mots d'exemple) par un locuteur identifié et qualifié, avec une licence qui permet la
  réutilisation. Ils s'enregistrent donc dans le studio du mode créateur, un par un, réécoutés avant
  d'être gardés. Un récitateur qualifié peut tout faire en une séance (environ 45 minutes).

## Examiné, non retenu (pour l'instant)

- **Quran Foundation (quran.com), audio mot par mot** : l'API donne pour chaque mot un chemin
  `wbw/…` à lire sur audio.qurancdn.com ; elle demande un serveur et des identifiants (client_id,
  client_secret), et ses conditions interdisent de vendre, sous-licencier ou redistribuer son contenu.
  Les coupes d'al-Ḥuṣarī donnent déjà le même récitateur que les versets, sans identifiants.
  https://api-docs.quran.foundation/legal/developer-terms/
- **QuranWBW** : ses fichiers mot par mot sont sur GitHub, « libres d'être clonés » selon son auteur ;
  l'ancienne version les attribuait à ReciteQuran.com : la chaîne des droits n'est pas claire.
- **Lingua Libre / Wikimedia Commons** : enregistrements sous CC BY-SA 4.0 (attribution obligatoire),
  plus de 1,4 million dans plus de 315 langues. Utilisables pour des mots isolés, à condition de
  vérifier pour chaque fichier le locuteur, l'arabe littéral (pas un dialecte) et la vocalisation
  exacte : tous iraient donc dans la file « à valider ».
- **Common Voice (Mozilla), arabe** : CC0, 158 heures dont 92 validées, 1 654 locuteurs ; corpus
  participatif aux accents mêlés : écarté comme référence de prononciation.
- **Arabic Speech Corpus (N. Halabi)** : licence contradictoire selon les sources (non commerciale
  d'après Wikipédia), arabe littéral à l'accent de Damas : écarté.
- **Méthodes enregistrées par des maîtres** (al-Qāʿida an-Nūrāniyya, Nūr al-Bayān, les makhārij du
  Dr Ayman Rushdi Suwayd, série publiée sur alukah.net) : droits réservés ; à citer ou intégrer par
  leur lecteur officiel, jamais à recopier. Modèle de demande d'autorisation ci-dessous.
- **YouTube** : uniquement en référence intégrée avec le lecteur officiel, jamais téléchargé.

## La voix générée, pour le vocabulaire et les phrases

Ce qui reste sans voix humaine : 65 454 textes dits, 1 847 572 caractères (liste par
scripts/langues/arabe/sons/inventaire.mts), par ordre de validation :

1. Parcours de lecture : 715 sons, 7 397 caractères.
2. Vocabulaire A1 : 1 407 sons, 15 133 caractères.
3. Vocabulaire A2 : 4 455 sons, 60 287 caractères.
4. Jeux de lettres, symboles, familles de mots : 1 967 sons, 18 662 caractères.
5. Vocabulaire B1 à C2 : 23 655 sons, 372 893 caractères.
6. Phrases A1 et A2, cours, conjugueur : 14 613 sons, 302 716 caractères.
7. Autres phrases (exemples B1 à C2, dictées, textes, histoires) : 18 642 sons, 1 070 484 caractères.

Moteurs disponibles sans compte séparé, par l'AI Gateway de Vercel (facturés au caractère sur le compte
Vercel), d'après la liste des modèles du 4 décembre :

- ElevenLabs Multilingual v2 (29 langues) : 0,00008 $ le caractère ; rangs 1 à 3 (82 817 caractères) : 6,6 $ ; tout : 148 $.
- ElevenLabs Flash v2.5 (32 langues) : 0,00004 $ ; rangs 1 à 3 : 3,3 $ ; tout : 74 $.
- Microsoft MAI-Voice-2 : 0,000022 $ ; rangs 1 à 3 : 1,8 $ ; tout : 41 $.
- Microsoft MAI-Voice-2-Flash : 0,000015 $ ; rangs 1 à 3 : 1,2 $ ; tout : 28 $.
- OpenAI TTS-1 : 0,000015 $ ; rangs 1 à 3 : 1,2 $ ; tout : 28 $.

Aucune de ces descriptions ne nomme l'arabe : seul un essai à l'oreille, sur un petit lot, peut
départager. Tout son généré entre « à valider » et ne joue pour l'élève qu'après un ✓.
Stockage : à 32 kbit/s, environ 550 Mo pour l'ensemble (à comparer au quota de l'offre Supabase).

## Recommandation

- **Alphabet** : le studio (voix humaine), 411 sons.
- **Mots et liaisons du Coran** : al-Ḥuṣarī muʿallim, en service (757 / 986) ; les autres gardent la
  voix de secours, et le verset entier reste à un toucher.
- **Mots courants et phrases** : une voix générée, essayée d'abord sur 20 sons par moteur, puis
  générée par rangs (1 à 3 d'abord, quelques dollars), chaque son validé à l'oreille avant de jouer.

## Modèle de demande d'autorisation

> السلام عليكم ورحمة الله وبركاته،
> أنا مؤسس تطبيق HaqqReason لتعليم العربية وقراءة القرآن للناطقين بالفرنسية، وهو تطبيق مجاني في أغلبه.
> أرجو الإذن باستعمال تسجيلاتكم لـ[اسم السلسلة] (نطق الحروف بحركاتها) داخل التطبيق، مع ذكر اسمكم ورابط مصدركم
> بوضوح على كل صفحة تستعملها، ودون أي تعديل في الصوت. وجزاكم الله خيرًا.
>
> Assalāmu ʿalaykum. Je suis le fondateur de HaqqReason, une application, gratuite pour l'essentiel,
> qui enseigne l'arabe et la lecture du Coran aux francophones. Je sollicite votre autorisation
> d'utiliser vos enregistrements de [nom de la série] (la prononciation des lettres et de leurs
> voyelles) dans l'application, avec votre nom et le lien vers votre source affichés clairement, sans
> aucune modification du son. Qu'Allah vous récompense.
