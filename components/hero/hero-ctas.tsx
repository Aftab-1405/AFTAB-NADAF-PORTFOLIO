import { ArrowDownToLine, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactButton } from "@/components/contact/contact-button";

export function HeroCtas(): ReactNode {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      <Link
        href="/projects"
        className="focus-ring group bg-foreground text-background inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
      >
        View automation work
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
      <ContactButton />
      <a
        href="https://drive.google.com/file/d/1cbebScFYSpSBmhGS9FKq87mkUKdldysm/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring text-foreground/65 hover:text-foreground inline-flex h-11 items-center justify-center gap-2 rounded-xl px-2 text-sm font-medium transition-colors"
      >
        <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
        Résumé
      </a>
    </div>
  );
}
