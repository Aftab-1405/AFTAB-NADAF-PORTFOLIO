import { ArrowDownToLine } from "lucide-react";
import type { ReactNode } from "react";

import { ContactButton } from "./contact-button";

export function ContactCardCtas(): ReactNode {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      <ContactButton />
      <a
        href="https://drive.google.com/file/d/1cbebScFYSpSBmhGS9FKq87mkUKdldysm/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring border-background/15 bg-background/6 text-background hover:border-inverse-accent/45 hover:text-inverse-accent inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors"
      >
        <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
        View résumé
      </a>
    </div>
  );
}
