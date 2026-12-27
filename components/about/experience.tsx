import Image from "next/image";
import type { ReactNode } from "react";

type Role = {
  title: string;
  period: string;
};

type ExperienceEntry = {
  company: string;
  roles: readonly [Role, ...Role[]];
  highlights: readonly string[];
  logoSrc: string;
};

const ENTRIES: readonly ExperienceEntry[] = [
  {
    company: "NuSummit Cybersecurity",
    roles: [{ title: "Associate Consultant", period: "Aug 2026 – Present" }],
    highlights: [
      "Built Omicron, an AI-assisted tool that checked 64 controls in 10 minutes in a pilot test, an estimated 92% less time than manual review.",
      "Scheduled Tenable.sc scans for a banking client, then investigated CVEs to separate real findings from false positives.",
      "Worked with the responsible teams to close open vulnerabilities through NXAM and ServiceNow.",
      "Ran OS and middleware configuration scans and consolidated the reports with Python.",
      "Automated the team’s email tracking with Power Automate, so fewer requests were missed.",
    ],
    logoSrc: "/images/companies/nusummit_cybersecurity_logo.png",
  },
  {
    company: "Quality Kiosk Technologies",
    roles: [
      { title: "Test Engineer", period: "Mar 2025 – Feb 2026" },
      { title: "Digital Quality Engineer", period: "Jun 2024 – Mar 2025" },
    ],
    highlights: [
      "Tested role-based permissions, user limits and maker-checker approvals in corporate banking and payment APIs.",
      "Automated web and REST API tests with Python, pytest and Selenium, cutting regression time by 60%.",
      "Worked with developers to investigate defects and verify fixes.",
    ],
    logoSrc: "/images/companies/quality_kiosk_logo.png",
  },
  {
    company: "CodeMind Technologies",
    roles: [
      {
        title: "Junior Software Engineer (Intern)",
        period: "Sep 2023 – Dec 2023",
      },
    ],
    highlights: [],
    logoSrc: "/images/companies/code_mind_technologies.png",
  },
];

export function Experience(): ReactNode {
  return (
    <section aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="display text-[1.6rem] sm:text-[2rem]"
      >
        Experience
      </h2>
      <ul className="border-rule divide-rule mt-6 divide-y border-y">
        {ENTRIES.map((entry) => (
          <li
            key={entry.company}
            className="grid gap-x-12 gap-y-5 py-8 md:grid-cols-[18rem_1fr]"
          >
            <div>
              <span
                className="border-rule mb-4 inline-flex h-12 w-24 items-center justify-center rounded-lg border bg-white px-2"
                aria-hidden="true"
              >
                <Image
                  src={entry.logoSrc}
                  alt=""
                  width={160}
                  height={80}
                  unoptimized
                  className="max-h-8 w-full object-contain"
                  draggable={false}
                />
              </span>
              <h3 className="text-[19px] leading-snug font-semibold">
                {entry.company}
              </h3>
              {entry.roles.map((role) => (
                <p key={role.period} className="mt-2 text-[16px] leading-snug">
                  {role.title}
                  <span className="text-muted-copy block text-[15px]">
                    {role.period}
                  </span>
                </p>
              ))}
            </div>
            {entry.highlights.length > 0 ? (
              <ul className="text-body-copy marker:text-accent max-w-[64ch] list-disc space-y-2.5 pl-5 text-[17px] leading-[1.55]">
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
