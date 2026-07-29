"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
  /** Path to light-mode local logo file in /public */
  logoSrc?: string;
  /** Path to dark-mode local logo file in /public */
  logoDarkSrc?: string;
  /** Background colour for the logo box when logoSrc is set */
  logoBg?: string;
};

// A grouped entry represents one company card which may contain multiple roles.
type GroupedEntry = {
  company: string;
  slug?: string;
  brand?: string;
  logoSrc?: string;
  logoDarkSrc?: string;
  logoBg?: string;
  roles: { role: string; period: string }[];
};

const ENTRIES: Entry[] = [
  {
    company: "Quality Kiosk Technologies",
    role: "Test Engineer",
    period: "Mar 2025 – Feb 2026",
    logoSrc: "/images/companies/quality_kiosk_logo.svg",
    // SVG paths are all white — needs a dark box so the logo is visible
    logoBg: "#0a0a0a",
  },
  {
    company: "Quality Kiosk Technologies",
    role: "Digital Quality Engineer",
    period: "Jun 2024 – Mar 2025",
    logoSrc: "/images/companies/quality_kiosk_logo.svg",
    logoBg: "#0a0a0a",
  },
  {
    company: "CodeMind Technologies",
    role: "Junior Software Engineer (Intern)",
    period: "Sep 2023 – Dec 2023",
    logoSrc: "/images/companies/code_mind_technologies.png",
    logoDarkSrc: "/images/companies/code_mind_technologies_dark.png",
  },
];

/**
 * Groups consecutive entries with the same company name into a single
 * GroupedEntry. Non-consecutive entries for the same company are kept
 * separate (different stints). This handles any number of role changes
 * at the same company seamlessly.
 */
function groupEntries(entries: Entry[]): GroupedEntry[] {
  const groups: GroupedEntry[] = [];

  for (const entry of entries) {
    const last = groups[groups.length - 1];
    if (last && last.company === entry.company) {
      // Same company as previous — add this role to the existing group.
      last.roles.push({ role: entry.role, period: entry.period });
    } else {
      // New company — start a fresh group.
      groups.push({
        company: entry.company,
        ...(entry.slug !== undefined ? { slug: entry.slug } : {}),
        ...(entry.brand !== undefined ? { brand: entry.brand } : {}),
        ...(entry.logoSrc !== undefined ? { logoSrc: entry.logoSrc } : {}),
        ...(entry.logoDarkSrc !== undefined ? { logoDarkSrc: entry.logoDarkSrc } : {}),
        ...(entry.logoBg !== undefined ? { logoBg: entry.logoBg } : {}),
        roles: [{ role: entry.role, period: entry.period }],
      });
    }
  }

  return groups;
}

const GROUPED = groupEntries(ENTRIES);

// For collapsed-height calculation we count visual "rows":
// each company group = 1 row (min-height), multi-role groups are taller
// but for the expand logic we just use a flat count of groups.
const COLLAPSED_GROUP_COUNT = 2.5;
const ROW_HEIGHT = 64;
const ROW_GAP = 8;

export function Experience(): ReactNode {
  const [open, setOpen] = useState(false);
  const collapsedHeight =
    Math.floor(COLLAPSED_GROUP_COUNT) * ROW_HEIGHT +
    Math.floor(COLLAPSED_GROUP_COUNT) * ROW_GAP +
    (COLLAPSED_GROUP_COUNT % 1) * ROW_HEIGHT;
  const hiddenCount = GROUPED.length - Math.floor(COLLAPSED_GROUP_COUNT);

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div
        className={`border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 sm:px-4 sm:pt-4 ${
          open || hiddenCount <= 0 ? "pb-2 sm:pb-4" : "pb-0"
        }`}
      >
        <motion.div
          className="relative"
          initial={false}
          animate={{
            // When there is nothing to hide, always show full height.
            height: open || hiddenCount <= 0 ? "auto" : collapsedHeight,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: "hidden" }}
        >
          <ul className="flex flex-col gap-2">
            {GROUPED.map((group) => (
              <li
                key={`${group.company}-${group.roles[0]?.period ?? group.company}`}
                className="bg-background border-foreground/5 flex items-start gap-4 rounded-3xl border p-2"
                style={{ minHeight: ROW_HEIGHT }}
              >
                {/* Company logo — anchored at top inline with company name */}
                <div className="shrink-0 pt-0.5">
                  <CompanyLogo entry={group} />
                </div>

                <div className="flex min-w-0 flex-1 flex-col py-1">
                  {/* Company name */}
                  <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                    {group.company}
                  </span>

                  {group.roles.length === 1 ? (
                    /* Single role — same inline layout as before */
                    <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                      {group.roles[0]!.role}
                      <span className="text-foreground/30 mx-2">•</span>
                      <span className="text-foreground/55">
                        {group.roles[0]!.period}
                      </span>
                    </span>
                  ) : (
                    /* Multiple roles — vertical timeline */
                    <ol className="relative mt-2 flex flex-col gap-0">
                      {group.roles.map((r, idx) => (
                        <li key={r.period} className="relative flex gap-3">
                          {/* Timeline spine + dot */}
                          <div className="relative flex flex-col items-center">
                            {/* Dot */}
                            <span
                              className="bg-foreground/20 mt-1 h-2 w-2 shrink-0 rounded-full"
                              aria-hidden="true"
                            />
                            {/* Vertical connector (all but last role) */}
                            {idx < group.roles.length - 1 && (
                              <span
                                className="bg-foreground/10 w-px grow"
                                aria-hidden="true"
                                style={{ minHeight: 16 }}
                              />
                            )}
                          </div>

                          {/* Role details */}
                          <div className="pb-3">
                            <p className="text-foreground/75 text-[14px] font-medium leading-tight tracking-tight sm:text-[15px]">
                              {r.role}
                            </p>
                            <p className="text-foreground/45 mt-0.5 text-[13px] tracking-tight">
                              {r.period}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <AnimatePresence>
          {/* Only show the blur fade when there are genuinely hidden items */}
          {!open && hiddenCount > 0 && (
            <motion.div
              key="fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0"
              style={{
                height: ROW_HEIGHT,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 80%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 80%)",
              }}
            />
          )}
        </AnimatePresence>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`focus-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[15px] font-medium tracking-tight ${
              open
                ? "relative mt-4"
                : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
            }`}
          >
            {open ? "Show less" : `Show ${hiddenCount} more`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyLogo({
  entry,
}: {
  entry: Pick<
    GroupedEntry,
    "company" | "slug" | "brand" | "logoSrc" | "logoDarkSrc" | "logoBg"
  >;
}): ReactNode {
  const initials = entry.company.charAt(0);

  // Background priority:
  //  1. explicit logoBg if provided
  //  2. if logoSrc is present, no hardcoded bg (uses subtle bg-foreground/5)
  //  3. slug -> white
  //  4. fallback -> brand
  const bgColor = entry.logoBg
    ? entry.logoBg
    : entry.logoSrc
      ? undefined
      : entry.slug
        ? "#ffffff"
        : entry.brand;

  return (
    <span
      className={`ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center ring-1 dark:ring-white/10 ${
        entry.logoBg ? "" : "bg-foreground/5 dark:bg-foreground/10"
      }`}
      aria-hidden="true"
      style={{
        borderRadius: 14,
        ...(bgColor ? { backgroundColor: bgColor } : {}),
      }}
    >
      {entry.logoSrc ? (
        entry.logoDarkSrc ? (
          <>
            <img
              src={entry.logoSrc}
              alt={entry.company}
              width={40}
              height={40}
              className="h-10 w-10 object-contain dark:hidden"
              draggable={false}
            />
            <img
              src={entry.logoDarkSrc}
              alt={entry.company}
              width={40}
              height={40}
              className="hidden h-10 w-10 object-contain dark:block"
              draggable={false}
            />
          </>
        ) : (
          <img
            src={entry.logoSrc}
            alt={entry.company}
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
        <span className="text-[18px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </span>
  );
}
