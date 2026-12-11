import "katex/dist/katex.min.css";
import "@fontsource-variable/literata/opsz.css";
import "@fontsource-variable/literata/opsz-italic.css";
import "./logique.css";
import "./valeurs.css";
import "./temps.css";
import "./termes.css";
import "./arguments.css";

/* L'espace « Logique » : ses styles (les couleurs des connecteurs) et ses polices (Literata, et celles de KaTeX pour les formules). */
export default function LayoutLogique({ children }: { children: React.ReactNode }) {
  return children;
}
