import Image from "next/image";
import type { ReactNode } from "react";

type Role = {
  role: string;
  period: string;
  isCurrent?: boolean;
};

type ExperienceEntry = {
  company: string;
  roles: readonly [Role, ...Role[]];
  logoSrc?: string;
  logoText?: string;
  logoDarkSrc?: string;
  logoBg?: string;
};

const ENTRIES: readonly ExperienceEntry[] = [
  {
    company: "NuSummit Cybersecurity",
    roles: [
      {
        role: "Associate Consultant",
        period: "Aug 2026 – Present",
        isCurrent: true,
      },
    ],
    logoSrc: "/images/companies/nusummit_cybersecurity_logo.png",
    logoBg: "#ffffff",
  },
  {
    company: "Quality Kiosk Technologies",
    roles: [
      { role: "Test Engineer", period: "Mar 2025 – Feb 2026" },
      { role: "Digital Quality Engineer", period: "Jun 2024 – Mar 2025" },
    ],
    logoSrc: "/images/companies/quality_kiosk_logo.png",
    logoBg: "#ffffff",
  },
  {
    company: "CodeMind Technologies",
    roles: [
      {
        role: "Junior Software Engineer (Intern)",
        period: "Sep 2023 – Dec 2023",
      },
    ],
    logoSrc: "/images/companies/code_mind_technologies.png",
    logoDarkSrc: "/images/companies/code_mind_technologies_dark.png",
  },
];

const ROW_HEIGHT = 64;

export function Experience(): ReactNode {
  return (
    <section
      className="flex flex-col gap-3"
      aria-labelledby="experience-heading"
    >
      <h2
        id="experience-heading"
        className="text-foreground text-[15px] font-semibold tracking-tight"
      >
        Experience
      </h2>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => {
            const isCurrentCompany = entry.roles.some((role) => role.isCurrent);

            return (
              <li
                key={entry.company}
                className={`flex items-start gap-3 rounded-3xl border p-2 transition-colors sm:gap-4 ${isCurrentCompany ? "border-accent/30 bg-accent-soft/50 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--accent)_8%,transparent)]" : "bg-background border-foreground/5"}`}
                style={{ minHeight: ROW_HEIGHT }}
              >
                <div className="shrink-0 pt-0.5">
                  <CompanyLogo entry={entry} />
                </div>

                <div className="flex min-w-0 flex-1 flex-col py-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span
                      className={`text-foreground text-[17px] tracking-tight sm:text-[18px] ${isCurrentCompany ? "font-bold" : "font-semibold"}`}
                    >
                      {entry.company}
                    </span>
                    {isCurrentCompany ? (
                      <span className="border-accent/25 bg-background/80 text-accent inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase">
                        <span
                          className="relative flex h-1.5 w-1.5"
                          aria-hidden="true"
                        >
                          <span className="bg-accent absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 motion-reduce:animate-none" />
                          <span className="bg-accent relative inline-flex h-1.5 w-1.5 rounded-full" />
                        </span>
                        Current
                      </span>
                    ) : null}
                  </div>

                  {entry.roles.length === 1 ? (
                    <span className="text-body-copy mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                      <span
                        className={
                          entry.roles[0].isCurrent
                            ? "text-foreground font-bold"
                            : undefined
                        }
                      >
                        {entry.roles[0].role}
                      </span>
                      <span className="text-foreground/30 mx-2">•</span>
                      <span className="text-muted-copy font-normal">
                        {entry.roles[0].period}
                      </span>
                    </span>
                  ) : (
                    <ol className="relative mt-2 flex flex-col gap-0">
                      {entry.roles.map((role, index) => (
                        <li key={role.period} className="relative flex gap-3">
                          <div className="relative flex flex-col items-center">
                            <span
                              className="bg-foreground/20 mt-1 h-2 w-2 shrink-0 rounded-full"
                              aria-hidden="true"
                            />
                            {index < entry.roles.length - 1 ? (
                              <span
                                className="bg-foreground/10 w-px grow"
                                aria-hidden="true"
                                style={{ minHeight: 16 }}
                              />
                            ) : null}
                          </div>

                          <div className="pb-3">
                            <p
                              className={`text-[14px] leading-tight tracking-tight sm:text-[15px] ${role.isCurrent ? "text-foreground font-bold" : "text-foreground/75 font-medium"}`}
                            >
                              {role.role}
                            </p>
                            <p className="text-muted-copy mt-0.5 text-[13px] tracking-tight">
                              {role.period}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CompanyLogo({ entry }: { entry: ExperienceEntry }): ReactNode {
  return (
    <span
      className={`ring-foreground/8 inline-flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden px-1.5 ring-1 dark:ring-white/10 ${
        entry.logoBg ? "" : "bg-foreground/5 dark:bg-foreground/10"
      }`}
      aria-hidden="true"
      style={{
        borderRadius: 14,
        ...(entry.logoBg ? { backgroundColor: entry.logoBg } : {}),
      }}
    >
      {entry.logoText ? (
        <span className="text-accent text-[14px] font-bold tracking-[-0.04em]">
          {entry.logoText}
        </span>
      ) : entry.logoDarkSrc && entry.logoSrc ? (
        <>
          <Image
            src={entry.logoSrc}
            alt=""
            width={160}
            height={80}
            unoptimized
            className="max-h-9 w-full object-contain dark:hidden"
            draggable={false}
          />
          <Image
            src={entry.logoDarkSrc}
            alt=""
            width={160}
            height={80}
            unoptimized
            className="hidden max-h-9 w-full object-contain dark:block"
            draggable={false}
          />
        </>
      ) : entry.logoSrc ? (
        <Image
          src={entry.logoSrc}
          alt=""
          width={160}
          height={80}
          unoptimized
          className="max-h-9 w-full object-contain"
          draggable={false}
        />
      ) : null}
    </span>
  );
}
