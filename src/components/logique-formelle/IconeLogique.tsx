import type { SVGProps } from "react";

/** L'icône de l'espace « Logique » : le signe ⊢ (« permet de déduire »), dans le trait des icônes du site. */
export function IconeLogique({ strokeWidth = 2, ...props }: SVGProps<SVGSVGElement> & { strokeWidth?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 4v16" />
      <path d="M6 12h12" />
      <circle cx="17.5" cy="5.5" r="1.2" />
      <circle cx="14.5" cy="18.5" r="1.2" />
      <circle cx="20.5" cy="18.5" r="1.2" />
    </svg>
  );
}
