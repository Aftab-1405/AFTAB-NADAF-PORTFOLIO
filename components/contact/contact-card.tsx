import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import { EMAIL } from "./contact-button";

export function ContactCard(): ReactNode {
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <div className="border-foreground/8 bg-foreground text-background relative w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm">
        <div className="relative w-full overflow-hidden rounded-[1.6rem]">
          <div
            aria-hidden="true"
            className="bg-accent/35 absolute -top-32 -right-20 h-96 w-96 rounded-full blur-3xl"
          />
          <div
            aria-hidden="true"
            className="technical-grid absolute inset-0 opacity-20 invert"
          />

          <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-8 md:grid-cols-[1.2fr_0.8fr] md:items-stretch md:gap-8 md:p-9">
            <div className="flex flex-col items-start gap-5">
              <p className="text-inverse-accent font-mono text-[12px] font-semibold tracking-[0.18em] uppercase">
                Have a quality challenge?
              </p>
              <h2 className="text-background max-w-[11ch] font-serif text-[2.75rem] leading-[1] font-medium tracking-tight sm:text-[3.5rem] lg:text-[4rem]">
                Let&rsquo;s make the next release safer.
              </h2>
              <p className="text-background/65 mb-4 max-w-[39ch] text-[17px] leading-[1.55] tracking-tight sm:text-[19px]">
                I&rsquo;m always open to automation challenges and conversations
                with teams that care about secure, dependable software.
              </p>
              <ContactCardCtas />
            </div>

            <div className="border-background/15 bg-background/6 flex flex-col items-start justify-between gap-12 rounded-[1.1rem] border p-6 sm:p-8">
              <div>
                <p className="text-inverse-muted font-mono text-[12px] tracking-[0.16em] uppercase">
                  Direct
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="focus-ring text-background hover:text-inverse-accent mt-2 block text-[15px] font-medium break-all transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <SocialIcon
                  href={`mailto:${EMAIL}`}
                  label="Email"
                  icon={Mail}
                />
                <SocialIcon
                  href="https://www.linkedin.com/in/aftab-nadaf/"
                  label="LinkedIn"
                  icon={Linkedin}
                />
                <SocialIcon
                  href="https://github.com/Aftab-1405"
                  label="GitHub"
                  icon={Github}
                />
              </div>
              <div>
                <p className="text-inverse-muted text-[13px] tracking-tight">
                  2026 &copy; Aftab Nadaf
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}): ReactNode {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      aria-label={label}
      className="focus-ring border-background/15 bg-background/6 text-background/70 hover:border-inverse-accent/50 hover:text-inverse-accent inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors"
      {...props}
    >
      <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
    </Link>
  );
}
