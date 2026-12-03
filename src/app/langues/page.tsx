import type { Metadata } from "next";
import { BoutonTheme } from "@/components/BoutonTheme";
import { BoutonCompte } from "@/components/compte/BoutonCompte";
import { Logo } from "@/components/Logo";
import { exigerCompte } from "@/lib/compte/session";
import { THEMES_AR, TOUTES_LES_ENTREES_AR } from "@/lib/langues/arabe/themes/index";
import { HISTOIRES, HISTOIRES_AR } from "@/lib/langues/histoires/catalogue";
import { chiffresVocabulaire } from "@/lib/modules/page";
import { amiri, naskh } from "./polices-arabes";
import { AncienLien, DerniereLangue, Quitter } from "./Portes";
import "./langues.css";
import "./portes.css";
import "@fontsource-variable/literata/opsz.css";

/*
 * L'entrée du Polyglotte (autrefois Le Truchement) : on choisit sa langue. L'anglais garde tout ce qu'il avait (à /langues/anglais) ;
 * l'arabe a sa propre maison (à /langues/arabe), avec l'alphabet et la prononciation en plus.
 */

export const metadata: Metadata = {
  title: "Le Polyglotte — apprendre les langues",
  description: "Apprendre l'anglais ou l'arabe depuis le français : vocabulaire révisé au bon moment, dictées, histoires, conjugaison, grammaire ; pour l'arabe, l'alphabet et la prononciation de chaque lettre.",
};

export default async function ChoixDeLaLangue() {
  await exigerCompte("/langues");
  const { mots, themes } = await chiffresVocabulaire();
  return (
    <div className={`lg lg-espace lp ${naskh.variable} ${amiri.variable}`} data-accent="azur">
      <AncienLien />
      <header className="lg-tete sans-impression">
        <Logo />
        <span className="lg-tete-titre" aria-hidden="true">
          Le Polyglotte
        </span>
        <span className="flex-1" />
        <BoutonTheme />
        <BoutonCompte />
        <Quitter />
      </header>

      <main className="lp-scene">
        <h1 className="lp-titre">Quelle langue veux-tu apprendre ?</h1>
        <p className="lp-chapo">Chaque langue a sa maison : ses mots, ses révisions, son dictionnaire et ses progrès, qui te suivent sur tous tes appareils.</p>

        <div className="lp-portes">
          <a href="/langues/anglais" className="lp-porte" data-langue="en">
            <DerniereLangue code="en" />
            <span className="lp-nom-original" lang="en">
              English
            </span>
            <span className="lp-nom">L&apos;anglais</span>
            <span className="lp-detail">
              {mots} mots en {themes} thèmes, du A1 au C2, {HISTOIRES.length} histoires, des dictées, la conjugaison et la grammaire, tes vidéos et tes PDF traduits mot à mot.
            </span>
            <span className="lp-entrer">Entrer</span>
          </a>

          <a href="/langues/arabe" className="lp-porte" data-langue="ar">
            <DerniereLangue code="ar" />
            <span className="lp-filigrane" aria-hidden="true">
              ع
            </span>
            <span className="lp-nom-original" lang="ar" dir="rtl">
              العَرَبِيَّة
            </span>
            <span className="lp-nom">L&apos;arabe</span>
            <span className="lp-detail">
              L&apos;alphabet lettre par lettre, la bouche en coupe pour prononcer chaque son comme un natif, une méthode pour apprendre à lire, le tajwīd de la lecture de Ḥafṣ en 25 leçons, puis {TOUTES_LES_ENTREES_AR.length.toLocaleString("fr-FR")} mots avec leurs harakat en {THEMES_AR.length} thèmes, du A1 au C2, la conjugaison, la grammaire, les racines et les schèmes, {HISTOIRES_AR.length} histoires vocalisées et des dictées.
            </span>
            <span className="lp-entrer">Entrer</span>
          </a>
        </div>
      </main>
    </div>
  );
}
