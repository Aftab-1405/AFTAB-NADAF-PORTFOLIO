import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Project = {
  name: string;
  summary: string;
  stack: string;
  href: string;
};

const PROJECTS: readonly Project[] = [
  {
    name: "Journal Management System",
    summary:
      "A private journal API with BCrypt credentials, role-based access and per-user isolation on every journal endpoint.",
    stack: "Java, Spring Boot, MongoDB",
    href: "https://github.com/Aftab-1405/Journal-Management-System",
  },
  {
    name: "DEMN Backend",
    summary:
      "A social platform API that runs each post through OCR or speech extraction, claim checks and moderation before publishing.",
    stack: "Python, Flask, Celery",
    href: "https://github.com/Aftab-1405/DEMN-BACK-END",
  },
  {
    name: "NopCommerce Automation",
    summary:
      "A page-object UI test framework with data-driven tests, parallel runs and a screenshot for every failure.",
    stack: "Python, pytest, Selenium",
    href: "/projects/nopcommerce-automation",
  },
  {
    name: "Employee Payroll System",
    summary:
      "An early console app that models full-time and part-time pay rules.",
    stack: "Java",
    href: "https://github.com/Aftab-1405/Employee-Payroll-Management-System",
  },
];

export function ProjectList(): ReactNode {
  return (
    <ul className="border-rule divide-rule divide-y border-y">
      {PROJECTS.map((project) => {
        const isExternal = project.href.startsWith("http");
        return (
          <li key={project.name}>
            <Link
              href={project.href}
              className="focus-ring group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[15rem_1fr_13rem] md:items-baseline"
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <h3 className="group-hover:text-accent text-[18px] leading-snug font-semibold transition-colors">
                {project.name}
              </h3>
              <p className="text-body-copy max-w-[62ch] text-[16px] leading-[1.55]">
                {project.summary}
              </p>
              <p className="text-muted-copy flex items-start justify-between gap-3 text-[15px]">
                {project.stack}
                {isExternal ? (
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-label="Opens GitHub"
                  />
                ) : null}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
