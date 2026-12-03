/* Le nom des 114 sourates, pour citer les versets (« al-Baqara 2:255 »). */
export const SOURATES = [
  "al-Fātiḥa", "al-Baqara", "Āl ʿImrān", "an-Nisāʾ", "al-Māʾida", "al-Anʿām", "al-Aʿrāf", "al-Anfāl", "at-Tawba", "Yūnus",
  "Hūd", "Yūsuf", "ar-Raʿd", "Ibrāhīm", "al-Ḥijr", "an-Naḥl", "al-Isrāʾ", "al-Kahf", "Maryam", "Ṭā-Hā",
  "al-Anbiyāʾ", "al-Ḥajj", "al-Muʾminūn", "an-Nūr", "al-Furqān", "ash-Shuʿarāʾ", "an-Naml", "al-Qaṣaṣ", "al-ʿAnkabūt", "ar-Rūm",
  "Luqmān", "as-Sajda", "al-Aḥzāb", "Sabaʾ", "Fāṭir", "Yā-Sīn", "aṣ-Ṣāffāt", "Ṣād", "az-Zumar", "Ghāfir",
  "Fuṣṣilat", "ash-Shūrā", "az-Zukhruf", "ad-Dukhān", "al-Jāthiya", "al-Aḥqāf", "Muḥammad", "al-Fatḥ", "al-Ḥujurāt", "Qāf",
  "adh-Dhāriyāt", "aṭ-Ṭūr", "an-Najm", "al-Qamar", "ar-Raḥmān", "al-Wāqiʿa", "al-Ḥadīd", "al-Mujādala", "al-Ḥashr", "al-Mumtaḥana",
  "aṣ-Ṣaff", "al-Jumuʿa", "al-Munāfiqūn", "at-Taghābun", "aṭ-Ṭalāq", "at-Taḥrīm", "al-Mulk", "al-Qalam", "al-Ḥāqqa", "al-Maʿārij",
  "Nūḥ", "al-Jinn", "al-Muzzammil", "al-Muddaththir", "al-Qiyāma", "al-Insān", "al-Mursalāt", "an-Nabaʾ", "an-Nāziʿāt", "ʿAbasa",
  "at-Takwīr", "al-Infiṭār", "al-Muṭaffifīn", "al-Inshiqāq", "al-Burūj", "aṭ-Ṭāriq", "al-Aʿlā", "al-Ghāshiya", "al-Fajr", "al-Balad",
  "ash-Shams", "al-Layl", "aḍ-Ḍuḥā", "ash-Sharḥ", "at-Tīn", "al-ʿAlaq", "al-Qadr", "al-Bayyina", "az-Zalzala", "al-ʿĀdiyāt",
  "al-Qāriʿa", "at-Takāthur", "al-ʿAṣr", "al-Humaza", "al-Fīl", "Quraysh", "al-Māʿūn", "al-Kawthar", "al-Kāfirūn", "an-Naṣr",
  "al-Masad", "al-Ikhlāṣ", "al-Falaq", "an-Nās",
];

/** « al-Baqara 2:255 ». */
export const referenceVerset = (s: number, v: number) => `${SOURATES[s - 1] ?? "Sourate"} ${s}:${v}`;
