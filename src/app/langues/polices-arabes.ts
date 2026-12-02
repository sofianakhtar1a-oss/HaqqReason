import localFont from "next/font/local";

/*
 * Les polices de l'arabe, servies par le site lui-même (aucun service extérieur).
 * Elles ne couvrent que les lettres arabes (unicode-range, écrit en toutes lettres dans chaque appel :
 * le chargeur de polices n'accepte que des valeurs littérales) : placées en tête d'une pile de polices,
 * elles dessinent l'arabe et laissent le français à la police habituelle. L'arabe, plus petit que le
 * latin à taille égale et chargé de harakat, est agrandi (size-adjust) pour se lire sans effort.
 *
 * Noto Naskh Arabic : le texte courant (harakat nettes à toutes les tailles).
 * Amiri : les grandes lettres et les titres (le naskh classique des livres).
 * Les replis ne nomment que des polices arabes : dans un texte mêlé, le latin passe à la police
 * suivante de la pile (Literata, Instrument Sans) au lieu d'une police système.
 */

export const naskh = localFont({
  src: "../../../node_modules/@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--police-arabe",
  preload: false,
  fallback: ["Noto Naskh Arabic"],
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC" },
    { prop: "size-adjust", value: "118%" },
  ],
});

export const amiri = localFont({
  src: [
    { path: "../../../node_modules/@fontsource/amiri/files/amiri-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../node_modules/@fontsource/amiri/files/amiri-arabic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--police-arabe-titre",
  preload: false,
  fallback: ["Amiri", "Noto Naskh Arabic"],
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC" },
    { prop: "size-adjust", value: "122%" },
  ],
});
