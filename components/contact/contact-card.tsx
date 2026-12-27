import type { ReactNode } from "react";

import { EMAIL, GITHUB, LINKEDIN, RESUME } from "@/lib/links";

const LINKS = [
  { label: "LinkedIn", href: LINKEDIN },
  { label: "GitHub", href: GITHUB },
  { label: "Résumé", href: RESUME },
] as const;

export function ContactCard(): ReactNode {
  return (
    <footer className="bg-panel text-panel-foreground mt-16">
      <div className="mx-auto w-full max-w-280 px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="display max-w-[20ch] text-[2rem] sm:text-[2.6rem]">
          Hiring for application or AI security?
        </h2>
        <p className="text-panel-muted mt-4 max-w-[52ch] text-[17px] leading-[1.6]">
          I&rsquo;m interested in AppSec, product security, VAPT and AI security
          roles, especially in Pune.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="focus-ring mt-7 inline-block py-1 text-[1.3rem] font-semibold break-all underline decoration-1 underline-offset-[0.3em] sm:text-[1.7rem]"
        >
          {EMAIL}
        </a>
        <div className="border-panel-foreground/20 mt-12 flex flex-wrap items-center gap-x-7 gap-y-2 border-t pt-5 text-[15px]">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring py-2 font-medium hover:underline hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
          <p className="text-panel-muted sm:ml-auto">© 2026 Aftab Nadaf</p>
        </div>
      </div>
    </footer>
  );
}
