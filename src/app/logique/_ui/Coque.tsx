"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { basculerTheme } from "@/components/BoutonTheme";
import { BoutonCompte } from "@/components/compte/BoutonCompte";
import { Logo } from "@/components/Logo";
import { useLogique } from "@/lib/logique-formelle/progression";
import { useTextes } from "@/lib/modules/textes-client";

/* La coque de l'espace « Logique » : la barre du haut (logo, nom, points, thème, compte) et la page. */

export function Coque({ children }: { children: React.ReactNode }) {
  const t = useTextes("logique");
  const etat = useLogique();
  const chemin = usePathname() ?? "";
  const p = etat.profil;
  return (
    <div className="lf" data-accent="pourpre">
      <header className="lf-tete">
        <span className="lf-tete-logo">
          <Logo />
        </span>
        <Link className="lf-tete-titre" href="/logique">
          <span className="lf-tete-nom">{t("tete.titre")}</span>
          <span className="lf-tete-sous">{t("tete.sous")}</span>
        </Link>
        <nav className="lf-tete-nav" aria-label="L'espace Logique">
          <Link href="/logique/formelle" aria-current={chemin.startsWith("/logique/formelle") ? "page" : undefined}>
            {t("formelle.titre")}
          </Link>
        </nav>
        <div className="lf-tete-actions">
          <span className="lf-score" title="Tes points et ta série de jours">
            <span className="lf-score-points">{p.points}</span>
            <span className="lf-score-unite">pts</span>
            {p.jours > 0 && <span className="lf-score-serie">{p.jours} j</span>}
          </span>
          <button type="button" className="lf-icone" onClick={basculerTheme} aria-label="Changer de thème (clair ou sombre)">
            <Sun size={18} className="lf-theme-soleil" aria-hidden="true" />
            <Moon size={18} className="lf-theme-lune" aria-hidden="true" />
          </button>
          <BoutonCompte texte="jamais" />
        </div>
      </header>
      <main className="lf-corps" id="contenu">
        {children}
      </main>
    </div>
  );
}
