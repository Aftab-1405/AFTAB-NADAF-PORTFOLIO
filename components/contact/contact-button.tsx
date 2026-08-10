import { Mail } from "lucide-react";
import type { ReactNode } from "react";

export const EMAIL = "an713374@gmail.com";

export function ContactButton(): ReactNode {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className="focus-ring border-foreground/10 bg-background text-foreground hover:border-accent/30 hover:bg-accent-soft hover:text-accent inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors"
    >
      <Mail className="h-4 w-4" aria-hidden="true" />
      Email me
    </a>
  );
}
