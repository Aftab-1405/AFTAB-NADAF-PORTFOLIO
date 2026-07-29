import type { ReactNode } from "react";

type Entry = {
  school: string;
  degree: string;
  period: string;
  slug?: string;
  /** Path to light-mode local logo file in /public */
  logoSrc?: string;
  /** Path to dark-mode local logo file in /public */
  logoDarkSrc?: string;
};

const ENTRIES: Entry[] = [
  {
    school: "Shivaji University, Kolhapur",
    degree: "B.Tech, Computer Science & Engineering (CGPA: 8.30)",
    period: "2021 – 2024",
    logoSrc: "/images/companies/shivaji_university_logo.png",
    logoDarkSrc: "/images/companies/shivaji_university_logo_dark.png",
  },
];

const ROW_HEIGHT = 64;

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.school}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.school.charAt(0);
  return (
    <span
      className="border-foreground/15 bg-foreground/5 dark:bg-foreground/10 inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border"
      aria-hidden="true"
      style={{ borderRadius: 14 }}
    >
      {entry.logoSrc ? (
        entry.logoDarkSrc ? (
          <>
            <img
              src={entry.logoSrc}
              alt={entry.school}
              width={40}
              height={40}
              className="h-10 w-10 object-contain dark:hidden"
              draggable={false}
            />
            <img
              src={entry.logoDarkSrc}
              alt={entry.school}
              width={40}
              height={40}
              className="hidden h-10 w-10 object-contain dark:block"
              draggable={false}
            />
          </>
        ) : (
          <img
            src={entry.logoSrc}
            alt={entry.school}
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            draggable={false}
          />
        )
      ) : entry.slug ? (
        /* SimpleIcons CDN fallback */
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        /* Initials fallback */
        <span className="text-foreground/60 text-[18px] font-semibold tracking-tight">
          {initials}
        </span>
      )}
    </span>
  );
}
